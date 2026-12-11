document.addEventListener('DOMContentLoaded', () => {
  const megaMenuBtn = document.getElementById('megaMenuBtn');
  const megaMenuPanel = document.getElementById('megaMenuPanel');
  const megaMenuItem = document.getElementById('megaMenuItem');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');

  // Toggle Mega Menu
  function setMegaMenu(open) {
    megaMenuBtn.setAttribute('aria-expanded', String(open));
    megaMenuPanel.classList.toggle('is-open', open);
  }

  megaMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = megaMenuBtn.getAttribute('aria-expanded') === 'true';
    setMegaMenu(!isOpen);
  });

  megaMenuItem.addEventListener('mouseenter', () => {
    if (window.innerWidth > 768) setMegaMenu(true);
  });

  megaMenuItem.addEventListener('mouseleave', () => {
    if (window.innerWidth > 768) setMegaMenu(false);
  });

  document.addEventListener('click', (e) => {
    if (!megaMenuItem.contains(e.target)) {
      setMegaMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMegaMenu(false);
      mainNav.classList.remove('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Mobile Menu Toggle
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Filter Services
  const filterTabs = document.querySelectorAll('.filter-tab');
  const serviceCards = document.querySelectorAll('.service-card');

  function applyFilter(category) {
    filterTabs.forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.filter === category);
    });

    serviceCards.forEach((card) => {
      const match = category === 'all' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !match);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      applyFilter(tab.dataset.filter);
    });
  });

  document.querySelectorAll('.mega-card-link').forEach((link) => {
    link.addEventListener('click', () => {
      const targetFilter = link.dataset.filter || 'all';
      applyFilter(targetFilter);
      setMegaMenu(false);
      mainNav.classList.remove('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // =========================================================
  // CALENDLY-STYLE INTERACTIVE SCHEDULER
  // =========================================================
  const calServiceSelect = document.getElementById('calServiceSelect');
  const calSelectedTitle = document.getElementById('calSelectedTitle');
  const calDuration = document.getElementById('calDuration');
  const calSummaryDateTime = document.getElementById('calSummaryDateTime');

  const calMonthLabel = document.getElementById('calMonthLabel');
  const calDaysGrid = document.getElementById('calDaysGrid');
  const calPrevMonth = document.getElementById('calPrevMonth');
  const calNextMonth = document.getElementById('calNextMonth');
  const calSelectedDayLabel = document.getElementById('calSelectedDayLabel');
  const calSlotsList = document.getElementById('calSlotsList');

  const calStepOne = document.getElementById('calStepOne');
  const calStepTwo = document.getElementById('calStepTwo');
  const calStepThree = document.getElementById('calStepThree');
  const calBackBtn = document.getElementById('calBackBtn');
  const calResetBtn = document.getElementById('calResetBtn');
  const calConfirmText = document.getElementById('calConfirmText');
  const calSendWhatsAppBtn = document.getElementById('calSendWhatsAppBtn');

  const monthsIT = [
    'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
    'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
  ];
  const weekdaysIT = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];

  const weekdaySlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '14:30', '15:30', '16:30'];
  const saturdaySlots = ['07:30', '08:30', '09:30', '10:30', '11:30', '14:30', '15:30', '16:30'];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  let selectedDate = new Date(today);
  if (selectedDate.getDay() === 0) {
    selectedDate.setDate(selectedDate.getDate() + 1);
    viewYear = selectedDate.getFullYear();
    viewMonth = selectedDate.getMonth();
  }
  let selectedSlot = null;

  document.querySelectorAll('.card-link[data-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const srv = btn.dataset.service;
      for (const opt of calServiceSelect.options) {
        if (opt.value === srv) {
          calServiceSelect.value = srv;
          calServiceSelect.dispatchEvent(new Event('change'));
          break;
        }
      }
    });
  });

  calServiceSelect.addEventListener('change', () => {
    const opt = calServiceSelect.options[calServiceSelect.selectedIndex];
    calSelectedTitle.textContent = opt.value;
    calDuration.textContent = opt.dataset.duration || '45 min';
  });

  function formatDateItalian(dateObj) {
    const dayName = weekdaysIT[dateObj.getDay()];
    return `${dayName} ${dateObj.getDate()} ${monthsIT[dateObj.getMonth()]}`;
  }

  function updateSummary() {
    if (selectedDate && selectedSlot) {
      calSummaryDateTime.textContent = `${selectedSlot}, ${formatDateItalian(selectedDate)} ${selectedDate.getFullYear()}`;
    } else if (selectedDate) {
      calSummaryDateTime.textContent = `${formatDateItalian(selectedDate)} (scegli ora)`;
    }
  }

  function renderSlots() {
    calSlotsList.innerHTML = '';
    if (!selectedDate) return;

    calSelectedDayLabel.textContent = formatDateItalian(selectedDate);
    const slots = selectedDate.getDay() === 6 ? saturdaySlots : weekdaySlots;

    slots.forEach((timeStr) => {
      const row = document.createElement('div');
      row.className = 'cal-slot-row';

      const timeBtn = document.createElement('button');
      timeBtn.type = 'button';
      timeBtn.className = 'cal-slot-btn' + (selectedSlot === timeStr ? ' is-active' : '');
      timeBtn.textContent = timeStr;

      timeBtn.addEventListener('click', () => {
        selectedSlot = timeStr;
        updateSummary();
        renderSlots();
      });

      row.appendChild(timeBtn);

      if (selectedSlot === timeStr) {
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'cal-confirm-slot-btn';
        nextBtn.textContent = 'Avanti';
        nextBtn.addEventListener('click', () => {
          calStepOne.classList.add('is-hidden');
          calStepTwo.classList.remove('is-hidden');
        });
        row.appendChild(nextBtn);
      }

      calSlotsList.appendChild(row);
    });
  }

  function renderCalendar() {
    calMonthLabel.textContent = `${monthsIT[viewMonth]} ${viewYear}`;
    calDaysGrid.innerHTML = '';

    const firstDay = new Date(viewYear, viewMonth, 1);
    let startOffset = firstDay.getDay() - 1;
    if (startOffset < 0) startOffset = 6;

    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    for (let i = 0; i < startOffset; i++) {
      const empty = document.createElement('button');
      empty.type = 'button';
      empty.className = 'cal-day is-empty';
      empty.disabled = true;
      calDaysGrid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const cellDate = new Date(viewYear, viewMonth, d);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-day';
      btn.textContent = String(d);

      const isSunday = cellDate.getDay() === 0;
      const isPast = cellDate < today;

      if (isSunday || isPast) {
        btn.disabled = true;
      } else {
        if (
          selectedDate &&
          cellDate.getDate() === selectedDate.getDate() &&
          cellDate.getMonth() === selectedDate.getMonth() &&
          cellDate.getFullYear() === selectedDate.getFullYear()
        ) {
          btn.classList.add('is-selected');
        }

        btn.addEventListener('click', () => {
          selectedDate = cellDate;
          selectedSlot = null;
          renderCalendar();
          renderSlots();
          updateSummary();
        });
      }

      calDaysGrid.appendChild(btn);
    }
  }

  calPrevMonth.addEventListener('click', () => {
    viewMonth--;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear--;
    }
    renderCalendar();
  });

  calNextMonth.addEventListener('click', () => {
    viewMonth++;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear++;
    }
    renderCalendar();
  });

  calBackBtn.addEventListener('click', () => {
    calStepTwo.classList.add('is-hidden');
    calStepOne.classList.remove('is-hidden');
  });

  calStepTwo.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('calName').value.trim();
    const phone = document.getElementById('calPhone').value.trim();
    const car = document.getElementById('calCar').value.trim();
    const notes = document.getElementById('calNotes').value.trim();
    const service = calServiceSelect.value;
    const dateLabel = `${formatDateItalian(selectedDate)} ${selectedDate.getFullYear()} alle ${selectedSlot}`;

    calConfirmText.textContent = `${name}, abbiamo preparato la tua prenotazione per "${service}" (${dateLabel}). Clicca qui sotto per inviare la conferma immediata al centro.`;

    let waMsg = `Ciao Tufano Wash & Detailing, vorrei confermare una prenotazione dal sito:\n• Servizio: ${service}\n• Data e Ora: ${dateLabel}\n• Cliente: ${name} (${phone})`;
    if (car) waMsg += `\n• Auto: ${car}`;
    if (notes) waMsg += `\n• Note: ${notes}`;

    calSendWhatsAppBtn.href = `https://wa.me/393928772618?text=${encodeURIComponent(waMsg)}`;

    calStepTwo.classList.add('is-hidden');
    calStepThree.classList.remove('is-hidden');
  });

  calResetBtn.addEventListener('click', () => {
    selectedSlot = null;
    calStepTwo.reset();
    calStepThree.classList.add('is-hidden');
    calStepOne.classList.remove('is-hidden');
    renderSlots();
    updateSummary();
  });

  renderCalendar();
  renderSlots();
  updateSummary();
});
