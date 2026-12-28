(() => {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  const $ = selector => form.querySelector(selector);
  const peopleSelect = $('#people');
  const citizenshipSelect = $('#citizenship');
  const peopleLabel = form.querySelector('label[for="people"]');
  const citizenshipLabel = form.querySelector('label[for="citizenship"]');
  const originalMessage = $('#message');
  const feedback = $('#bookingFeedback');
  const submitButton = form.querySelector('button[type="submit"]');

  const copy = {
    RO: {
      main: 'Persoana 1 — Contact principal',
      citizenship: 'Cetățenie / pașaport',
      others: 'Persoane suplimentare',
      add: 'Adaugă persoană',
      remove: 'Elimină',
      name: 'Nume și prenume',
      phone: 'Telefon (opțional)',
      count: 'Număr de persoane',
      total: 'Total pentru grup',
      deposit: 'Avans total',
      balance: 'Rest de plată',
      missing: 'Completează numele fiecărei persoane adăugate.',
      sending: 'SE TRIMITE...',
      success: 'Solicitarea a fost trimisă cu succes! Te vom contacta pentru confirmare.',
      error: 'Nu am putut trimite solicitarea. Te rugăm să încerci din nou.',
      participants: 'Participanți'
    },
    EN: {
      main: 'Person 1 — Main contact',
      citizenship: 'Citizenship / passport',
      others: 'Additional people',
      add: 'Add person',
      remove: 'Remove',
      name: 'Full name',
      phone: 'Phone (optional)',
      count: 'Number of people',
      total: 'Group total',
      deposit: 'Total deposit',
      balance: 'Remaining balance',
      missing: 'Please enter the name of every additional person.',
      sending: 'SENDING...',
      success: 'Your request was sent successfully! We will contact you to confirm.',
      error: "We couldn't send your request. Please try again.",
      participants: 'Participants'
    },
    RU: {
      main: 'Участник 1 — Основной контакт',
      citizenship: 'Гражданство / паспорт',
      others: 'Дополнительные участники',
      add: 'Добавить участника',
      remove: 'Удалить',
      name: 'Имя и фамилия',
      phone: 'Телефон (необязательно)',
      count: 'Количество человек',
      total: 'Итого за группу',
      deposit: 'Общая предоплата',
      balance: 'Остаток к оплате',
      missing: 'Укажите имя каждого дополнительного участника.',
      sending: 'ОТПРАВКА...',
      success: 'Запрос успешно отправлен! Мы свяжемся с вами для подтверждения.',
      error: 'Не удалось отправить запрос. Попробуйте ещё раз.',
      participants: 'Участники'
    }
  };

  let participants = [{ citizenship: 'md' }];
  let sending = false;

  const lang = () =>
    (document.documentElement.lang || 'ro').slice(0, 2).toUpperCase();

  const words = () => copy[lang()] || copy.RO;

  const currency = value =>
    `${Number(value).toLocaleString('en-US')} €`;

  const manager = document.createElement('section');
  manager.id = 'participantManager';
  manager.className = 'participant-manager';

  if (peopleLabel) peopleLabel.replaceWith(manager);
  if (peopleSelect) peopleSelect.hidden = true;
  if (citizenshipLabel) citizenshipLabel.hidden = true;
  if (citizenshipSelect) citizenshipSelect.hidden = true;

  const style = document.createElement('style');
  style.textContent = `
    #participantManager{display:grid;gap:15px;margin:8px 0 12px}
    .participant-manager-heading{font-size:18px;font-weight:700;margin:0 0 2px}
    .participant-card{border:1px solid var(--line);border-radius:17px;padding:15px;display:grid;gap:9px}
    .participant-card-title{font-size:16px;font-weight:700;margin:0 0 3px}
    .participant-card label{font-size:14px;font-weight:600;color:var(--muted);margin-top:3px}
    .participant-card input,.participant-card select{width:100%;min-height:49px;border:1px solid var(--line);border-radius:13px;background:var(--field);color:var(--fg);padding:11px 13px}
    .participant-card-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .participant-remove{border:0;background:transparent;color:var(--muted);font:inherit;font-size:13px;text-decoration:underline;padding:5px;cursor:pointer}
    .participant-add{width:100%;min-height:52px;border:1px solid var(--line);border-radius:999px;background:transparent;color:var(--fg);font:inherit;font-weight:700;cursor:pointer}
    .participant-add:active{opacity:.7}
    .participant-summary-count{color:var(--muted);font-size:14px;margin:0 0 5px}
  `;
  document.head.append(style);

  function getCurrentTrip() {
    return typeof getTrip === 'function' ? getTrip() : null;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  function syncHiddenFields() {
    if (peopleSelect) peopleSelect.value = String(participants.length);
    if (citizenshipSelect) {
      citizenshipSelect.value = participants[0]?.citizenship || 'md';
    }
  }

  function renderParticipants() {
    const w = words();

    manager.innerHTML = `
      <h2 class="participant-manager-heading">${w.main}</h2>

      <div class="participant-card">
        <label for="participantCitizenship0">${w.citizenship}</label>
        <select id="participantCitizenship0" data-citizenship="0">
          <option value="md">Republica Moldova</option>
          <option value="ro">România</option>
          <option value="other">Altă cetățenie</option>
        </select>
      </div>

      ${participants.length > 1
        ? `<h3 class="participant-manager-heading">${w.others}</h3>`
        : ''}

      ${participants.slice(1).map((person, index) => {
        const i = index + 1;
        return `
          <div class="participant-card">
            <div class="participant-card-top">
              <h3 class="participant-card-title">Persoana ${i + 1}</h3>
              <button class="participant-remove" type="button"
                data-remove-participant="${i}">${w.remove}</button>
            </div>

            <label for="participantName${i}">${w.name}</label>
            <input id="participantName${i}" data-name="${i}"
              type="text" autocomplete="off" required
              value="${escapeHtml(person.name || '')}">

            <label for="participantPhone${i}">${w.phone}</label>
            <input id="participantPhone${i}" data-phone="${i}" type="tel"
              value="${escapeHtml(person.phone || '')}">

            <label for="participantCitizenship${i}">${w.citizenship}</label>
            <select id="participantCitizenship${i}" data-citizenship="${i}">
              <option value="md" ${person.citizenship === 'md' ? 'selected' : ''}>Republica Moldova</option>
              <option value="ro" ${person.citizenship === 'ro' ? 'selected' : ''}>România</option>
              <option value="other" ${person.citizenship === 'other' ? 'selected' : ''}>Altă cetățenie</option>
            </select>
          </div>
        `;
      }).join('')}

      <button type="button" class="participant-add" id="addParticipantButton">
        ＋ ${w.add}
      </button>

      <p class="participant-summary-count">${w.count}: ${participants.length}</p>
    `;

    manager.querySelectorAll('[data-citizenship]').forEach(el => {
      el.value = participants[Number(el.dataset.citizenship)].citizenship;
      el.addEventListener('change', () => {
        participants[Number(el.dataset.citizenship)].citizenship = el.value;
        syncHiddenFields();
      });
    });

    manager.querySelectorAll('[data-name]').forEach(el => {
      el.addEventListener('input', () => {
        participants[Number(el.dataset.name)].name = el.value;
      });
    });

    manager.querySelectorAll('[data-phone]').forEach(el => {
      el.addEventListener('input', () => {
        participants[Number(el.dataset.phone)].phone = el.value;
      });
    });

    manager.querySelectorAll('[data-remove-participant]').forEach(el => {
      el.addEventListener('click', () => {
        participants.splice(Number(el.dataset.removeParticipant), 1);
        renderParticipants();
        updateSummary();
      });
    });

    $('#addParticipantButton').addEventListener('click', () => {
      participants.push({
        name: '',
        phone: '',
        citizenship: 'md'
      });

      renderParticipants();
      updateSummary();

      manager.querySelector(
        `[data-name="${participants.length - 1}"]`
      )?.focus();
    });

    syncHiddenFields();
  }

  function updateSummary() {
    const currentTrip = getCurrentTrip();
    if (!currentTrip) return;

    const count = participants.length;
    const total = Number(currentTrip.price) * count;
    const deposit = Number(currentTrip.advance) * count;
    const balance = total - deposit;

    $('#bookingTotal').textContent = currency(total);
    $('#bookingAdvance').textContent = currency(deposit);
    $('#bookingBalance').textContent = currency(balance);

    const rows = form.querySelectorAll('.summary-row');
    if (rows[0]) rows[0].querySelector('span').textContent = words().total;
    if (rows[1]) rows[1].querySelector('span').textContent = words().deposit;
    if (rows[2]) rows[2].querySelector('span').textContent = words().balance;

    syncHiddenFields();
  }

  window.updateBookingSummary = updateSummary;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    event.stopImmediatePropagation();

    if (sending) return;

    const w = words();
    const missing = participants.slice(1).some(
      person => !String(person.name || '').trim()
    );

    if (missing) {
      feedback.textContent = w.missing;
      feedback.hidden = false;
      return;
    }

    const currentTrip = getCurrentTrip();

    if (!currentTrip || !window.emailjs) {
      feedback.textContent = w.error;
      feedback.hidden = false;
      return;
    }

    const primaryName = $('#fullName').value.trim();
    const primaryPhone = $('#phone').value.trim();

    if (!primaryName || !primaryPhone) {
      feedback.textContent = w.missing;
      feedback.hidden = false;
      return;
    }

    const citizenshipNames = {
      md: 'Republica Moldova',
      ro: 'România',
      other: 'Altă cetățenie'
    };

    const participantDetails = [
      `1. ${primaryName} | ${primaryPhone} | ${citizenshipNames[participants[0].citizenship]}`,
      ...participants.slice(1).map((person, index) =>
        `${index + 2}. ${person.name} | ${person.phone || '—'} | ${citizenshipNames[person.citizenship]}`
      )
    ].join('\n');

    const userMessage = originalMessage.value.trim();
    const message =
      `${w.participants}:\n${participantDetails}` +
      (userMessage ? `\n\nMesaj: ${userMessage}` : '');

    const payment =
      form.querySelector('input[name="payment"]:checked')?.value || '';

    const count = participants.length;
    const total = Number(currentTrip.price) * count;
    const deposit = Number(currentTrip.advance) * count;

    const templateParams = {
      trip: currentTrip.name[lang()] || currentTrip.name.RO,
      date: currentTrip.date,
      name: primaryName,
      phone: primaryPhone,
      people: count,
      citizenship: citizenshipNames[participants[0].citizenship],
      payment,
      total: currency(total),
      deposit: currency(deposit),
      message,
      passenger_details: participantDetails
    };

    sending = true;
    submitButton.disabled = true;
    submitButton.textContent = w.sending;
    feedback.hidden = true;

    try {
      await window.emailjs.send(
        'service_55c838n',
        'template_alwjyte',
        templateParams
      );

      feedback.textContent = w.success;
      feedback.hidden = false;

      form.reset();
      participants = [{ citizenship: 'md' }];
      renderParticipants();
      updateSummary();

    } catch (error) {
      console.error('EmailJS error:', error);
      feedback.textContent = w.error;
      feedback.hidden = false;

    } finally {
      sending = false;
      submitButton.disabled = false;
      submitButton.textContent = 'TRIMITE SOLICITAREA ↗';
    }
  }, true);

  renderParticipants();
  updateSummary();
})();
