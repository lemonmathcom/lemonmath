/* Shared print and export options for tests and worksheets. */
(function () {
  'use strict';
  const source = document.currentScript.src;
  const vi = document.documentElement.lang === 'vi';
  const brandKey = 'lm-document-brand';
  const headingKey = 'lm-document-heading:' + location.pathname.replace(/\/+$/, '');
  const T = vi ? {
    options: 'Đầu đề và thương hiệu', exam: 'Dùng mẫu đề của trường hoặc Sở', brand: 'Gắn thương hiệu cá nhân',
    authority: 'Cơ quan chủ quản', school: 'Trường hoặc đơn vị ra đề', examName: 'Tên kỳ kiểm tra', year: 'Năm học',
    subject: 'Môn', grade: 'Lớp', duration: 'Thời gian làm bài',
    name: 'Tên giáo viên hoặc thương hiệu', line: 'Dòng phụ (lớp, đơn vị hoặc liên hệ)', logo: 'Logo cá nhân (PNG, JPG, WebP)',
    remove: 'Gỡ logo', invalid: 'Chọn ảnh PNG, JPG hoặc WebP có dung lượng tối đa 4 MB.',
    saved: 'Thông tin được lưu trên trình duyệt này.', failed: 'Trình duyệt không lưu được cài đặt. Thay đổi vẫn dùng được trên trang này.',
    word: 'Tải Word (.docx)', wordBusy: 'Đang tạo file Word…', wordError: 'Chưa tạo được file Word. Hãy thử lại.'
  } : {
    options: 'Document heading and branding', exam: 'Use a school or education authority exam heading', brand: 'Add personal branding',
    authority: 'Education authority', school: 'School or examining body', examName: 'Exam name', year: 'School year',
    subject: 'Subject', grade: 'Grade', duration: 'Time allowed',
    name: 'Teacher or brand name', line: 'Second line (class, organisation or contact)', logo: 'Personal logo (PNG, JPEG, WebP)',
    remove: 'Remove logo', invalid: 'Choose a PNG, JPEG or WebP image up to 4 MB.',
    saved: 'These settings are saved in this browser.', failed: 'The browser could not save the settings. You can still use them on this page.',
    word: 'Download Word (.docx)', wordBusy: 'Creating the Word file…', wordError: 'The Word file could not be created. Please try again.'
  };
  const examFields = ['authority', 'school', 'examName', 'year', 'subject', 'grade', 'duration'];
  const brandFields = ['name', 'line'];
  const profileFields = ['brand', 'logo', ...brandFields];
  const headingFields = ['exam', ...examFields];
  const fieldsFrom = (fields, values) => Object.fromEntries(fields.map((field) => [field, values[field]]));
  const read = (key, fields) => {
    try { return fieldsFrom(fields, JSON.parse(localStorage.getItem(key)) || {}); }
    catch { return {}; }
  };
  const state = { ...read(brandKey, profileFields), ...read(headingKey, headingFields) };

  function settings() { return { ...state }; }

  function input(field) {
    const label = document.createElement('label');
    const control = document.createElement('input');
    control.type = 'text';
    control.maxLength = 100;
    control.value = typeof state[field] === 'string' ? state[field] : '';
    control.dataset.docField = field;
    label.append(T[field], control);
    return label;
  }

  async function logoFromFile(file) {
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 4 * 1024 * 1024) throw new Error('logo');
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const ratio = Math.min(1, 480 / image.naturalWidth, 160 / image.naturalHeight);
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/png');
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function editor(onChange) {
    const box = document.createElement('details');
    box.className = 'lm-doc-options';
    box.innerHTML = `<summary>${T.options}</summary>
      <label class="lm-doc-toggle"><input type="checkbox" data-doc-field="exam"> ${T.exam}</label>
      <div class="lm-doc-fields" data-doc-group="exam"></div>
      <label class="lm-doc-toggle"><input type="checkbox" data-doc-field="brand"> ${T.brand}</label>
      <div class="lm-doc-fields" data-doc-group="brand"></div>
      <p class="lm-doc-status" role="status">${T.saved}</p>`;
    const exam = box.querySelector('[data-doc-group="exam"]');
    const brand = box.querySelector('[data-doc-group="brand"]');
    exam.append(...examFields.map(input));
    brand.append(...brandFields.map(input));
    const upload = document.createElement('label');
    upload.innerHTML = `${T.logo}<input type="file" accept="image/png,image/jpeg,image/webp">`;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'btn btn-outline';
    remove.textContent = T.remove;
    brand.append(upload, remove);
    const status = box.querySelector('[role="status"]');
    const refresh = () => {
      exam.hidden = !state.exam;
      brand.hidden = !state.brand;
      remove.hidden = !state.logo;
    };
    const save = (field) => {
      const profile = profileFields.includes(field);
      try {
        localStorage.setItem(profile ? brandKey : headingKey, JSON.stringify(fieldsFrom(profile ? profileFields : headingFields, state)));
        status.textContent = T.saved;
      }
      catch { status.textContent = T.failed; }
      refresh();
      onChange(settings());
    };
    box.querySelector('[data-doc-field="exam"]').checked = Boolean(state.exam);
    box.querySelector('[data-doc-field="brand"]').checked = Boolean(state.brand);
    box.addEventListener('input', ({ target }) => {
      const field = target.dataset.docField;
      if (!field) return;
      state[field] = target.type === 'checkbox' ? target.checked : target.value.trim();
      save(field);
    });
    let logoRequest = 0;
    upload.addEventListener('change', async ({ target }) => {
      const file = target.files[0];
      if (!file) return;
      const request = ++logoRequest;
      try {
        const logo = await logoFromFile(file);
        if (request !== logoRequest) return;
        state.logo = logo;
        save('logo');
      } catch {
        if (request === logoRequest) status.textContent = T.invalid;
      } finally {
        if (request === logoRequest) target.value = '';
      }
    });
    remove.addEventListener('click', () => { logoRequest++; upload.querySelector('input').value = ''; delete state.logo; save('logo'); });
    refresh();
    return box;
  }

  function header(settings, { answerKey = false, language = document.documentElement.lang, title = '', subtitle = '', kind = 'test', authority = '', duration = '' } = {}) {
    const text = (field) => typeof settings[field] === 'string' ? settings[field].slice(0, 100) : '';
    const add = (parent, tag, value) => {
      if (!value) return;
      const node = document.createElement(tag);
      node.textContent = value;
      parent.append(node);
    };
    const header = document.createElement('div');
    header.className = 'lm-doc-heading';
    if (settings.brand) {
      const brand = document.createElement('div');
      brand.className = 'lm-doc-brand';
      if (typeof settings.logo === 'string' && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(settings.logo)) {
        const logo = new Image();
        logo.alt = '';
        logo.src = settings.logo;
        brand.append(logo);
      }
      const labels = document.createElement('div');
      add(labels, 'strong', text('name'));
      add(labels, 'p', text('line'));
      if (labels.childElementCount) brand.append(labels);
      if (brand.childElementCount) header.append(brand);
    }
    if (!answerKey && title) {
      const isVi = language === 'vi';
      const labels = isVi ? { test: 'ĐỀ KIỂM TRA', worksheet: 'PHIẾU BÀI TẬP', document: 'TÀI LIỆU', subject: 'Môn thi', grade: 'Lớp', year: 'Năm học', duration: 'Thời gian làm bài' }
        : { test: 'TEST PAPER', worksheet: 'WORKSHEET', document: 'STUDY MATERIAL', subject: 'Subject', grade: 'Grade', year: 'School year', duration: 'Time allowed' };
      const details = (field) => settings.exam ? text(field) : '';
      const table = document.createElement('table');
      table.className = 'lm-doc-exam';
      const row = table.insertRow();
      const school = row.insertCell(), exam = row.insertCell();
      const institution = details('authority') || authority;
      add(school, 'strong', institution.toLocaleUpperCase(language));
      if (institution) school.lastElementChild.className = 'lm-doc-authority';
      add(school, 'strong', details('school').toLocaleUpperCase(language));
      add(school, 'strong', labels[kind]);
      if (kind === 'test') {
        add(school, 'em', '\u00a0');
        school.lastElementChild.className = 'lm-doc-page-count';
      }
      add(exam, 'strong', (details('examName') || title).toLocaleUpperCase(language));
      if (details('examName') && details('examName').toLocaleLowerCase(language) !== title.toLocaleLowerCase(language)) add(exam, 'strong', title);
      const subject = details('subject') || (kind === 'test' ? (isVi ? 'Toán' : 'Mathematics') : '');
      const lines = [subject && `${labels.subject}: ${subject.toLocaleUpperCase(language)}`, details('grade') && `${labels.grade}: ${details('grade')}`];
      add(exam, 'strong', lines.filter(Boolean).join(' – '));
      if (details('year')) add(exam, 'p', `${labels.year}: ${details('year')}`);
      const time = details('duration') || duration || (kind === 'test' ? (isVi ? '…… phút' : '…… minutes') : '');
      if (time) add(exam, 'em', `${labels.duration}: ${time}`);
      add(exam, 'p', subtitle);
      header.append(table);
    }
    return header;
  }

  function applyHeader(container, options, config) {
    const previous = container.querySelector(':scope > .lm-doc-heading');
    const next = header(options, config);
    if (!next.childElementCount) previous?.remove();
    else if (previous) previous.replaceWith(next);
    else container.prepend(next);
  }

  function pageCount(container, count, language = document.documentElement.lang) {
    const slot = container.querySelector('.lm-doc-page-count');
    if (!slot) return;
    const number = String(count).padStart(2, '0');
    slot.textContent = language === 'vi' ? `(Đề thi có ${number} trang)` : `(${number} pages)`;
  }

  function pageLabel(index, count, code, language = document.documentElement.lang) {
    const page = language === 'vi' ? `Trang ${index}/${count}` : `Page ${index} of ${count}`;
    return code ? page + (language === 'vi' ? ` - Mã đề thi ${code}` : ` - Test code ${code}`) : page;
  }

  function removeSiteLinks(container) {
    for (const link of container.querySelectorAll('a[href]')) {
      const host = link.hostname;
      if (host === location.hostname || host === 'lemonmath.com' || host?.endsWith('.lemonmath.com')) link.removeAttribute('href');
    }
  }

  let pdfRequest;
  function pdfLibraries() {
    if (!pdfRequest) {
      const load = (name) => new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = new URL('vendor/pdf/' + name, source).href;
        script.onload = resolve;
        script.onerror = () => { script.remove(); reject(new Error('Could not load ' + name)); };
        document.head.append(script);
      });
      pdfRequest = Promise.all([
        typeof window.html2canvas === 'function' || load('html2canvas-pro.min.js'),
        typeof window.jspdf?.jsPDF === 'function' || load('jspdf.umd.min.js')
      ]).then(() => {
        if (typeof window.html2canvas !== 'function' || typeof window.jspdf?.jsPDF !== 'function') {
          throw new Error('Could not initialise PDF libraries');
        }
        return { shot: window.html2canvas, PDF: window.jspdf.jsPDF };
      });
      pdfRequest.catch(() => { pdfRequest = undefined; });
    }
    return pdfRequest;
  }

  async function downloadWord(sections, filename, options) {
    const { makeDocx } = await import(new URL('document-word.js', source).href);
    const blob = await makeDocx(sections, options);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.docx`;
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  window.lmDocument = { settings, editor, applyHeader, pageCount, pageLabel, removeSiteLinks, pdfLibraries, downloadWord, text: T };
})();
