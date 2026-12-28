/* Shared print and export options for tests and worksheets. */
(function () {
  'use strict';
  const source = document.currentScript.src;
  const vi = document.documentElement.lang === 'vi';
  const brandKey = 'lm-document-brand';
  const headingKey = 'lm-document-heading:' + location.pathname.replace(/\/+$/, '');
  const T = vi ? {
    options: 'Đầu đề và thương hiệu', exam: 'Dùng mẫu đề của trường hoặc Sở', brand: 'Gắn thương hiệu cá nhân',
    authority: 'Cơ quan chủ quản', school: 'Trường hoặc đơn vị ra đề', examName: 'Tên kì kiểm tra', year: 'Năm học',
    subject: 'Môn', grade: 'Lớp', duration: 'Thời gian làm bài',
    name: 'Tên giáo viên hoặc thương hiệu', line: 'Dòng phụ (lớp, đơn vị hoặc liên hệ)', logo: 'Logo cá nhân (PNG, JPG, WebP)',
    remove: 'Gỡ logo', invalid: 'Chọn ảnh PNG, JPG hoặc WebP có dung lượng tối đa 4 MB.',
    saved: 'Thông tin được lưu trên trình duyệt này.', failed: 'Trình duyệt không lưu được cài đặt. Thay đổi vẫn dùng được trên trang này.',
    word: 'Tải Word (.docx)', wordBusy: 'Đang tạo file Word…', wordError: 'Chưa tạo được file Word. Hãy thử lại.',
    pdfError: 'Chưa tạo được file PDF. Hãy thử lại.', footer: 'Chân trang Lemonmath (mã QR, link tải)'
  } : {
    options: 'Document heading and branding', exam: 'Use a school or education authority exam heading', brand: 'Add personal branding',
    authority: 'Education authority', school: 'School or examining body', examName: 'Exam name', year: 'School year',
    subject: 'Subject', grade: 'Grade', duration: 'Time allowed',
    name: 'Teacher or brand name', line: 'Second line (class, organisation or contact)', logo: 'Personal logo (PNG, JPEG, WebP)',
    remove: 'Remove logo', invalid: 'Choose a PNG, JPEG or WebP image up to 4 MB.',
    saved: 'These settings are saved in this browser.', failed: 'The browser could not save the settings. You can still use them on this page.',
    word: 'Download Word (.docx)', wordBusy: 'Creating the Word file…', wordError: 'The Word file could not be created. Please try again.',
    pdfError: 'The PDF could not be created. Please try again.', footer: 'Lemonmath footer (QR code, download link)'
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
  /* Chân trang mã QR (20/12/2026, chủ dự án: "mọi tài liệu tải về, xuất ra từ trang web đều có chân trang là mã QR và
   * link tải tài liệu từ lemonmath.com, trừ đề kiểm tra được giáo viên tạo có lựa chọn bỏ chân trang mặc định đó và
   * điều chỉnh tiêu đề theo ý người tạo"). Every print, PDF and Word file carries the footer (settings().footer is always
   * true). Only a test a teacher makes (Tạo đề, Lớp học, the Ngân hàng câu hỏi paper builder) passes { teacher: true }:
   * there the footer can be switched off (settings().teacherFooter, remembered in this browser). */
  const footerKey = 'lm-document-footer';
  state.footer = true;
  try { state.teacherFooter = localStorage.getItem(footerKey) !== 'off'; }
  catch { state.teacherFooter = true; }

  function settings() { return { ...state, footer: true }; }
  const footerOn = (teacher) => teacher ? state.teacherFooter : true;

  function footerToggle(label, teacher) {   // label: one the build already drew next to the print button (keeps the page still)
    if (label === true) { teacher = true; label = undefined; }
    if (!teacher) {   // documents of the site: the footer is not optional
      label?.remove();
      return document.createDocumentFragment();
    }
    let control = label && label.querySelector('[data-doc-footer]');
    if (!control) {
      label = document.createElement('label');
      label.className = 'lm-doc-footer-toggle no-print';
      control = document.createElement('input');
      control.type = 'checkbox';
      control.dataset.docFooter = '';
      label.append(control, T.footer);
    }
    control.checked = state.teacherFooter;
    control.addEventListener('change', () => {
      state.teacherFooter = control.checked;
      try { localStorage.setItem(footerKey, state.teacherFooter ? 'on' : 'off'); } catch {}
      window.dispatchEvent(new Event('lm-document-footer-change'));
    });
    return label;
  }

  window.addEventListener('lm-document-footer-change', () => {
    for (const control of document.querySelectorAll('[data-doc-footer]')) control.checked = state.teacherFooter;
  });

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

  function header(settings, { answerKey = false, language = document.documentElement.lang, title = '', subtitle = '', kind = 'test', authority = '', duration = '', showKind = true, noun } = {}) {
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
      const labels = isVi ? { test: 'BÀI KIỂM TRA', worksheet: 'PHIẾU BÀI TẬP', document: 'TÀI LIỆU', subject: 'Môn thi', grade: 'Lớp', year: 'Năm học', duration: 'Thời gian làm bài' }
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
      // paper.js supplies noun for paginated exports. Static sheets keep their label.
      const countWorksheet = isVi && showKind && kind === 'worksheet' && noun !== undefined;
      if (showKind && kind !== 'test' && !countWorksheet) add(school, 'strong', labels[kind]);
      if (kind === 'test' || countWorksheet) {
        add(school, 'em', '\u00a0');
        school.lastElementChild.className = 'lm-doc-page-count';
        const word = noun === undefined ? documentNoun(title, kind) : noun;
        if (word) school.lastElementChild.dataset.noun = word;
        else school.lastElementChild.remove();   // Chuyên đề, Cẩm nang, Đề cương: no page-count line (26/12/2026)
      }
      const examName = details('examName').trim().toLocaleUpperCase(language);
      const titleUpper = title.trim().toLocaleUpperCase(language);
      const genericTitle = showKind && kind === 'test' ? labels.test : '';
      const generic = (name) => genericTitle && (name === genericTitle || name === (isVi ? 'ĐỀ KIỂM TRA' : 'MATHS TEST'));
      if (!generic(examName || titleUpper)) add(exam, 'strong', examName || titleUpper);
      if (examName && examName !== titleUpper && !generic(titleUpper)) add(exam, 'strong', title);
      const subject = details('subject') || (kind === 'test' ? (isVi ? 'Toán' : 'Mathematics') : '');
      const isTest = kind === 'test';
      let grade = details('grade').trim();
      if (isTest) {
        const gradePrefix = isVi ? /^lớp\s*:?\s*/i : /^grade\s*:?\s*/i;
        grade = grade.replace(gradePrefix, '');
        const parts = (subtitle || '').split('·').map(part => part.trim());
        for (const [index, part] of parts.entries()) {
          if (!gradePrefix.test(part)) continue;
          const value = part.replace(gradePrefix, '');
          if (!/^\d[\w.-]*$/.test(value)) continue;
          grade ||= value;
          parts.splice(index, 1);
          subtitle = parts.filter(Boolean).join(' · ');
          break;
        }
      }
      const subjectLine = subject && `${labels.subject}: ${subject.toLocaleUpperCase(language)}`;
      const gradeLine = grade && (isTest ? `${labels.grade} ${grade}` : `${labels.grade}: ${grade}`);
      add(exam, 'strong', [subjectLine, gradeLine].filter(Boolean).join(isTest ? ' - ' : ' – '));
      if (details('year')) add(exam, 'p', `${labels.year}: ${details('year')}`);
      const time = details('duration') || duration || (kind === 'test' ? (isVi ? '…… phút' : '…… minutes') : '');
      if (time) add(exam, 'em', `${labels.duration}: ${time}`);
      add(exam, 'p', subtitle);
      if (!school.childElementCount) school.remove();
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

  /* Tên loại tài liệu và tên tệp xuất (25/12/2026, chủ dự án: "Đề thi hay Phiếu hay Tài liệu, hay chuyên đề hay Đề kiểm tra,
   * đề ôn tập thì chỗ khoanh tròn phải thống nhất và đồng bộ với tên tài liệu xuất ra"). The line under the school name
   * ("(Đề ôn tập có 03 trang)") names the kind of document its title starts with, and the PDF or Word file carries that same
   * title, with its accents, as its name (the sibling rule for the Thư viện: tên file có dấu, không tên trang web). */
  // 26/12/2026, chủ dự án: "Đề thi thử thì chỉ cần ghi Đề thi có 03 trang, Phiếu bài tập thì chỉ cần ghi Phiếu có 03 trang,
  // Bài kiểm tra thì chỉ cần ghi Bài kiểm tra có 03 trang, Chuyên đề thì không cần ghi": each title start maps to a short
  // word; '' means no page-count line at all.
  const NOUNS = [['Đề kiểm tra', 'Đề kiểm tra'], ['Bài kiểm tra', 'Bài kiểm tra'], ['Đề ôn tập', 'Đề ôn tập'], ['Đề cương', ''],
    ['Đề', 'Đề thi'], ['Phiếu', 'Phiếu'], ['Chuyên đề', ''], ['Cẩm nang', ''], ['Tài liệu', 'Tài liệu'], ['Bài tập', 'Bài tập']];
  function documentNoun(title, kind = 'test') {
    const t = String(title || '').normalize('NFC').trim().replace(/^(?:tuyển chọn|tuyển câu từ|tuyển tập|bộ)\s+/iu, '');
    const lower = t.toLocaleLowerCase('vi');
    for (const [start, noun] of NOUNS) {
      const n = start.toLocaleLowerCase('vi');
      if (lower.startsWith(n) && (lower.length === n.length || /[\s,.:;·–(-]/u.test(lower[n.length]))) return noun;
    }
    if (kind === 'test') {
      if (lower.includes('kiểm tra')) return 'Đề kiểm tra';
      if (lower.includes('ôn tập')) return 'Đề ôn tập';
      if (lower.includes('thi')) return 'Đề thi';
    }
    return { worksheet: 'Phiếu', document: 'Tài liệu' }[kind] || 'Đề';
  }

  // "Đề ôn tập số 1 – Kiểm tra học kì 1 · Toán 6", "0116" -> "Đề ôn tập số 1 – Kiểm tra học kì 1 - Toán 6 - 0116"
  // (accents kept; only the characters Windows refuses in a file name are taken out)
  function fileName(...parts) {
    const name = parts.map((part) => String(part ?? '').normalize('NFC').replace(/\s*·\s*/g, ' - ').replace(/[\/\\]+/g, '-')
      .replace(/[<>:"|?*\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean).join(' - ');
    return Array.from(name).slice(0, 120).join('').replace(/[\s.\-–]+$/u, '').trim();
  }

  function pageCount(container, count, language = document.documentElement.lang) {
    const slot = container.querySelector('.lm-doc-page-count');
    if (!slot) return;
    const number = String(count).padStart(2, '0');
    slot.textContent = language === 'vi' ? `(${slot.dataset.noun || 'Đề'} có ${number} trang)` : `(${number} pages)`;
  }

  function pageLabel(index, count, code, language = document.documentElement.lang) {
    const page = `${language === 'vi' ? 'Trang' : 'Page'} ${index}/${count}`;
    return code ? page + (language === 'vi' ? ` - Mã đề ${code}` : ` - Test code ${code}`) : page;
  }

  const logo = new URL('lemonmath-mark.svg', source).href;
  const qrCache = new Map();
  let logoPng;
  function footerLogo() {
    logoPng ||= (async () => {
      const image = new Image();
      image.src = logo;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 144;
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/png');
    })().catch(() => logo);
    return logoPng;
  }
  /* own: a document Lemonmath wrote (22/12/2026, chủ dự án: "tất cả các phiếu, chuyên đề, cẩm nang… tài liệu biên soạn bởi
   * lemonmath đều có chân trang… 'Biên soạn bởi Lemonmath' kèm mã QR", "áp dụng tại mọi trang"): the whole footer on every
   * page, with the page number. A paper a teacher puts together, a tool's output and a document with a source (a school's
   * exam) are not ours to sign: they keep the lighter footer on the last page. */
  function footerInfo({ credit = '', url, language = document.documentElement.lang, teacher = false, own = !teacher && !credit.trim() } = {}) {
    const vietnamese = language === 'vi';
    const target = new URL(url || document.body.dataset.docUrl || document.querySelector('link[rel="canonical"]')?.href || location.pathname, 'https://lemonmath.com');
    const link = target.origin === 'https://lemonmath.com' ? target.origin + target.pathname : 'https://lemonmath.com/';
    return {
      url: link, logo, language, own,
      label: link.replace(/^https:\/\//, '').replace(/\/$/, ''),
      // bản nhẹ (20/12/2026, chủ dự án: "cách gắn nào tinh tế, thoải mái mà người tải về không thấy phiền"): an invitation
      // 21/12/2026 tối, chủ dự án: "bỏ nội dung cảm ơn, hãy đơn giản gọn nhẹ nhất có thể mục chân trang"
      prompt: vietnamese ? 'Lời giải và tài liệu cùng chủ đề: ' : 'Solutions and more on this topic: ',
      note: own ? (vietnamese ? 'Biên soạn bởi Lemonmath' : 'Prepared by Lemonmath') : credit.trim() ? fitFooterNote(`${vietnamese ? 'Nguồn' : 'Source'}: ${credit.trim()}`, 132) :
        vietnamese ? '' : 'Learn maths with curiosity and enthusiasm'
    };
  }

  function fitFooterNote(text, width) {
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.font = '8pt Arial';
    const maxWidth = width * 96 / 25.4;
    if (ctx.measureText(text).width <= maxWidth) return text;
    const date = text.match(/(?:\s*[,·]\s*)?(?:(?:năm(?: học)?|school year)\s+)?\(?\b\d{4}(?:\s*[-–]\s*\d{4})?\)?$/iu)?.[0] || '';
    const words = text.slice(0, text.length - date.length).trim().split(/\s+/);
    const tail = '…' + (date ? ` ${date.replace(/^[\s,·]+/, '')}` : '');
    while (words.length && ctx.measureText(words.join(' ') + tail).width > maxWidth) words.pop();
    return words.join(' ') + tail;
  }

  function footerQr(url) {
    if (!qrCache.has(url)) {
      const request = import(new URL('question-bank-qr.js', source).href)
        .then(({ default: qr }) => qr.toDataURL(url, { margin: 4, scale: 6, errorCorrectionLevel: 'M' }));
      qrCache.set(url, request);
      request.catch(() => qrCache.delete(url));
    }
    return qrCache.get(url);
  }

  // The QR code as SVG squares (1 unit = 1 module, 2 modules of quiet zone). The printed footer is a picture in the
  // page margin: a PNG inside it was left out by Chrome when printing (20/12/2026), squares always print.
  const qrPathCache = new Map();
  function footerQrPath(url) {
    if (!qrPathCache.has(url)) {
      const request = import(new URL('question-bank-qr.js', source).href).then(({ default: qr }) => {
        const { modules } = qr.create(url, { errorCorrectionLevel: 'M' });
        const n = modules.size, d = [];
        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n; c++) {
            if (!modules.get(r, c)) continue;
            let w = 1;
            while (c + w < n && modules.get(r, c + w)) w++;
            d.push(`M${c + 2} ${r + 2}h${w}v1h-${w}z`);
            c += w - 1;
          }
        }
        return { d: d.join(''), size: n + 4 };
      });
      qrPathCache.set(url, request);
      request.catch(() => qrPathCache.delete(url));
    }
    return qrPathCache.get(url);
  }

  /* The footer of a page (21/12/2026, chủ dự án: "chỉ có trang cuối có link và mã QR như bản nhẹ…, các trang còn lại chỉ
   * có logo quả chanh vàng"). The last page (full): small grey invitation, the link and a QR code about 1 cm wide; every
   * other page (mini): the lemon logo alone (and the test code of a test with several versions). A document of our own
   * (info.own, 22/12/2026) has the full footer and "2/5" on every page. */
  function footerElement(info, index, count, code, width = 188, mini = !info.own && Boolean(index) && index !== count) {
    const foot = document.createElement('div');
    foot.className = 'lm-doc-footer' + (mini ? ' lm-doc-footer-mini' : '');
    foot.innerHTML = mini ? '<img class="lm-doc-footer-logo" alt=""><div class="lm-doc-footer-copy"></div><div class="lm-doc-footer-page"></div>' :
      '<div class="lm-doc-footer-copy"><div class="lm-doc-footer-main"><span></span><a></a></div><div class="lm-doc-footer-note"></div></div><div class="lm-doc-footer-page"></div><a class="lm-doc-footer-qr"><img alt="QR Lemonmath"></a>';
    if (width < 150) foot.classList.add('lm-doc-footer-narrow');
    if (index && count) {
      // 22/12/2026, chủ dự án: "cuối trang mỗi tài liệu xuất ra đều có đánh số trang cạnh mã QR, gọn nhẹ"
      const line = document.createElement('div');
      line.textContent = `${index}/${count}`;   // 22/12/2026: "bỏ cả chữ Trang trước số thứ tự trang"
      foot.querySelector('.lm-doc-footer-page').append(line);
    }
    if (code) {
      const line = document.createElement('div');
      line.textContent = (info.language === 'vi' ? 'Mã đề ' : 'Test code ') + code;
      foot.querySelector('.lm-doc-footer-page').append(line);
    }
    if (mini) {
      const image = foot.querySelector('img');
      return { foot, ready: footerLogo().then((png) => { image.src = png; return image.decode(); }).catch(() => {}) };
    }
    foot.querySelector('span').textContent = info.prompt;
    const [link, qr] = foot.querySelectorAll('a');
    link.href = qr.href = info.url;
    link.textContent = info.label;
    if (!info.note) foot.querySelector('.lm-doc-footer-note').remove();
    else foot.querySelector('.lm-doc-footer-note').textContent = width < 150 ? fitFooterNote(info.note, width - 40) : info.note;
    const qrImage = qr.firstElementChild;
    const ready = footerQr(info.url).then((png) => { qrImage.src = png; return qrImage.decode(); }).catch(() => qr.remove());
    return { foot, ready };
  }

  /* The browser's own print of a document of ours: the footer is a real element, fixed at the foot of every printed page (so
   * its link can be clicked in a saved PDF), the body keeps 12 mm free at the end of each page, and the page number comes from
   * the page margin. Browsers that cannot keep that room (Safari) print the footer once, after the last line, as before. */
  const everyPage = window.CSS?.supports?.('box-decoration-break', 'clone');

  let markSvg;
  async function nativeFooter(info, foot) {
    // the page margin of every printed page: the lemon logo alone (the browser cannot tell which page is the last one,
    // so the link and the QR code follow the content, after the last line: printFooter)
    markSvg ||= fetch(info.logo).then((response) => response.ok ? response.text() : '').catch(() => '');
    const mark = (await markSvg).replace('<svg ', '<svg x="0" y="1" width="5" height="5" ');
    const asset = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="188mm" height="7mm" viewBox="0 0 188 7">${mark}</svg>`)}")`;
    const style = document.createElement('style');
    style.textContent = `@page lm-document {
      @bottom-left { content: ${asset}; width: 145mm; overflow: visible; text-align: left; vertical-align: middle; }
      @bottom-right { content: counter(page) "/" counter(pages); width: 40mm; padding: 0; text-align: right; vertical-align: middle; font: 6.5pt Arial, sans-serif; color: #888; }
    }`;
    foot.append(style);
  }

  function printFooter(target, info) {
    target.querySelector(':scope > .lm-doc-print-footer')?.remove();
    target.classList.add('lm-doc-print-page');
    if (!info) return Promise.resolve();
    // the link and the QR code once, after the last line of the document (on the last printed page)
    const { foot, ready } = footerElement(info);
    foot.classList.add('lm-doc-print-footer', 'lm-doc-print-fallback');
    target.append(foot);
    const fixed = info.own && everyPage && target.matches('body, .ws-sheet');
    document.body.classList.toggle('lm-doc-every-page', Boolean(fixed));
    if (fixed) {
      const style = document.createElement('style');
      style.textContent = '@page lm-document { margin-top: 5mm; margin-bottom: 3mm; @bottom-right { content: counter(page) "/" counter(pages); ' +
        'height: 10mm; margin-top: -10mm; width: 43mm; padding-right: 11mm; text-align: right; vertical-align: middle; ' +
        'font: 6.5pt Arial, sans-serif; color: #777; print-color-adjust: exact; } }';
      foot.append(style);
      return ready;
    }
    if (!('CSSMarginRule' in window)) return ready;
    return ready.then(() => nativeFooter(info, foot));
  }

  let pageFooterReady;
  function preparePageFooter() {
    const target = document.querySelector('.ws-sheet') || document.body;
    const credit = document.body.dataset.docCredit || '';
    // a tool's page prints what its user made (groups, a drawing): not a document Lemonmath wrote
    pageFooterReady = printFooter(target, footerInfo({ credit, teacher: Boolean(document.querySelector('.tl-page')) }));
    return pageFooterReady;
  }

  async function footerPicture(info, width = 188, index, count, typography, mini = false) {
    const { shot } = await pdfLibraries();
    const { foot, ready } = footerElement(info, index, count, '', width, mini);
    const stage = document.createElement('div');
    stage.className = 'lm-doc-footer-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.append(foot);
    foot.style.width = `${width}mm`;
    if (typography) {
      foot.style.setProperty('--lm-footer-brand-font', typography.fontFamily);
      foot.style.setProperty('--lm-footer-brand-size', typography.fontSize);
    }
    document.body.append(stage);
    try {
      await Promise.all([ready, document.fonts.ready]);
      return await shot(foot, { scale: 3, backgroundColor: '#fff', logging: false,
        ignoreElements: (element) => element.parentElement === document.body && element !== stage });
    } finally { stage.remove(); }
  }

  async function addPdfFooters(pdf, info, typography) {
    const count = pdf.getNumberOfPages();
    const pictures = new Map();
    for (let index = 1; index <= count; index++) {
      pdf.setPage(index);
      const width = pdf.internal.pageSize.getWidth() - 22;
      const top = pdf.internal.pageSize.getHeight() - 13;   // a 10 mm footer, 3 mm above the edge (21/12/2026)
      const mini = !info.own && index !== count;   // the link and the QR code on the last page, the lemon logo on the others
      const key = width + '-' + index;  // each page carries its own page number (22/12/2026)
      if (!pictures.has(key)) {
        const canvas = await footerPicture(info, width, index, count, typography, mini);
        pictures.set(key, canvas.toDataURL('image/png'));
        canvas.width = canvas.height = 0;
      }
      pdf.addImage(pictures.get(key), 'PNG', 11, top, width, 10);
      if (!mini) {
        pdf.link(11, top + 1, width - 36, 8, { url: info.url });
        pdf.link(11 + width - 10, top, 10, 10, { url: info.url });
      }
    }
  }

  function removeSiteLinks(container) {
    for (const link of container.querySelectorAll('a[href]')) {
      if (link.closest('.lm-doc-footer')) continue;
      const host = link.hostname;
      if (host === location.hostname || host === 'lemonmath.com' || host?.endsWith('.lemonmath.com')) link.removeAttribute('href');
    }
  }

  function renderExportMath(tex) {
    window.katex.render(tex.textContent, tex, {
      displayMode: tex.hasAttribute('data-d'), throwOnError: false, strict: 'ignore', trust: false,
      // The PDF canvas drops KaTeX's compact vector accent. It paints the stretchy arrow correctly.
      macros: { '\\vec': '\\overrightarrow' }
    });
    tex.classList.remove('tex');
  }

  async function frameFooters(frameDocument, pages, info, width) {
    if (!info) return;
    const style = frameDocument.createElement('link');
    style.rel = 'stylesheet';
    style.href = new URL('document-settings.css', source).href;
    const stylesReady = new Promise((resolve) => { style.onload = style.onerror = resolve; });
    frameDocument.head.append(style);
    const loaded = Array.from(pages, (page, index) => {
      const { foot, ready } = footerElement(info, index + 1, pages.length, '', width);
      foot.classList.add('lm-doc-frame-footer');
      page.append(foot);
      return ready;
    });
    await Promise.all([stylesReady, ...loaded]);
  }

  /* html2canvas cuts KaTeX's root sign (an SVG as wide as the radicand) exactly at the radicand's box, while the
   * browser lets the bar run about 0.1em further. In a PDF the tip of an exponent at the end of the radicand,
   * √(9 − x²), then stuck out past the bar (chủ dự án gửi ảnh 09/12/2026). The copy that is drawn gets the
   * browser's longer bar. */
  function canvasMath(doc) {
    const view = doc.defaultView || window;
    for (const svg of doc.querySelectorAll('.katex .hide-tail > svg')) {
      const width = svg.getBoundingClientRect().width;
      if (!width) continue;
      svg.style.width = (width + 0.12 * parseFloat(view.getComputedStyle(svg).fontSize)) + 'px';
      svg.parentElement.style.overflow = 'visible';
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
        // Every page picture of a PDF (worksheets, test papers, Word formula pictures) goes through canvasMath first.
        const shot = (element, options = {}) => window.html2canvas(element, {
          ...options,
          onclone(doc, clone) {
            const result = options.onclone?.(doc, clone);
            canvasMath(doc);
            return result;
          }
        });
        return { shot, PDF: window.jspdf.jsPDF };
      });
      pdfRequest.catch(() => { pdfRequest = undefined; });
    }
    return pdfRequest;
  }

  async function downloadWord(sections, filename, options) {
    const info = footerOn(options?.teacher) ? footerInfo(options) : null;
    const { makeDocx } = await import(new URL('document-word.js', source).href);
    const qr = info && await footerQr(info.url).catch(() => '');
    const blob = await makeDocx(sections, { ...options, footer: info && { ...info, qr } });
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

  // older pages may still carry the footer checkbox next to their print button: the footer is no longer optional there
  for (const label of document.querySelectorAll('.print-lesson + .lm-doc-footer-toggle')) label.remove();
  // Print buttons await this promise. Warm the QR after reading starts as native
  // print menus cannot wait for asynchronous work in beforeprint.
  const ensureFooter = () => pageFooterReady || preparePageFooter();
  const idlePrint = document.currentScript.hasAttribute('data-print-idle');
  if (document.getElementById('jr-app')) {
    window.addEventListener('beforeprint', ensureFooter, { once: true });
  } else if (idlePrint || document.currentScript.hasAttribute('data-print-on-demand')) {
    window.addEventListener('beforeprint', ensureFooter);
    window.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') ensureFooter();
    });
    if (idlePrint && !navigator.connection?.saveData) {
      window.addEventListener('load', () => setTimeout(() => {
        if (pageFooterReady) return;
        if (window.requestIdleCallback) window.requestIdleCallback(ensureFooter, { timeout: 2000 });
        else ensureFooter();
      }, 4000), { once: true });
    }
  } else preparePageFooter();
  window.lmDocument = { settings, footerOn, editor, applyHeader, pageCount, pageLabel, documentNoun, fileName, removeSiteLinks, pdfLibraries, downloadWord,
    footerToggle, footerInfo, footerElement, footerPicture, addPdfFooters, frameFooters, printFooter, renderExportMath, pageFooterReady: ensureFooter, text: T };
})();
