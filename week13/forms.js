(() => {
  'use strict';

  const h = React.createElement;
  const { useEffect, useRef, useState } = React;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const tasks = [
    ['counter', 'Live Character Counter'],
    ['contact', 'Contact Form'],
    ['skills', 'Skills Checklist'],
    ['feedback', 'Course Feedback'],
    ['registration', 'Multi-Step Registration'],
    ['profile', 'Student Profile Editor'],
    ['export', 'Student Profile Card Export'],
  ];

  function useFields(initial) {
    const [values, setValues] = useState(initial);
    function change({ target }) {
      const { name, type, checked, value } = target;
      setValues(previous => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
    }
    return [values, change, () => setValues(initial), setValues];
  }

  function Field({ label, name, value, onChange, error, type = 'text', options, ...attributes }) {
    const tag = options ? 'select' : type === 'textarea' ? 'textarea' : 'input';
    const id = React.useId();
    return h('div', { className: 'field' },
      h('label', { htmlFor: id }, label),
      h(tag, {
        ...attributes, id, name, value, onChange,
        ...(tag === 'input' ? { type } : {}),
        'aria-invalid': Boolean(error), 'aria-describedby': error ? id + '-error' : undefined,
      }, options?.map(([key, text]) => h('option', { key, value: key }, text))),
      error && h('small', { id: id + '-error', className: 'error', role: 'alert' }, error));
  }

  function Group({ title, options, selected, onSelect, type = 'checkbox', name }) {
    return h('fieldset', null, h('legend', null, title),
      h('div', { className: 'choices' }, options.map(option =>
        h('label', { key: option },
          h('input', { type, name, checked: selected.includes(option), onChange: () => onSelect(option) }),
          option))));
  }

  function toggle(list, item) {
    return list.includes(item) ? list.filter(value => value !== item) : [...list, item];
  }

  function Status({ children }) {
    return h('p', { className: 'status', role: 'status' }, children);
  }

  function Counter() {
    const [value, setValue] = useState('');
    return h(React.Fragment, null,
      h(Field, { label: 'Text to count', name: 'text', type: 'textarea', value, maxLength: 200,
        onChange: event => setValue(event.target.value) }),
      h('progress', { max: 200, value: value.length, 'aria-label': 'Character limit' }),
      h(Status, null, value.length + ' / 200' + (value.length === 200 ? ' · Limit reached' : '')),
      h('button', { type: 'button', onClick: () => setValue(''), disabled: !value }, 'Clear text'));
  }

  function Contact() {
    const [values, change, reset] = useFields({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState('');
    function submit(event) {
      event.preventDefault();
      const next = {};
      if (!values.name.trim()) next.name = 'Enter your name.';
      if (!emailPattern.test(values.email.trim())) next.email = 'Enter a valid email address.';
      if (!values.message.trim()) next.message = 'Enter a message.';
      setErrors(next);
      setSent('');
      if (Object.keys(next).length) return;
      setSent(values.name.trim());
      reset();
    }
    return h('form', { noValidate: true, onSubmit: submit },
      ...[['name', 'Name'], ['email', 'Email', 'email'], ['message', 'Message', 'textarea']]
        .map(([name, label, type]) => h(Field, { key: name, name, label, type, value: values[name], onChange: change, error: errors[name], required: true })),
      h('button', null, 'Send practice message'),
      sent && h(Status, null, 'Thanks, ' + sent + '! Your practice message was accepted.'));
  }

  function Skills({ selected, setSelected }) {
    return h(React.Fragment, null,
      h(Group, { title: 'Pick your skills', options: ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Git'],
        selected, onSelect: item => setSelected(previous => toggle(previous, item)) }),
      h(Status, null, selected.length + ' of 6 selected'),
      selected.length > 3 && h('p', { className: 'error', role: 'alert' }, 'You selected more than three skills.'),
      selected.length > 0 && h('p', { className: 'preview' }, 'Your selected skills can now be imported into the Student Profile Editor.'));
  }

  function Feedback() {
    const [values, change, reset] = useFields({ name: '', id: '', comments: '' });
    const [rating, setRating] = useState('');
    const [topics, setTopics] = useState([]);
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState('');
    function submit(event) {
      event.preventDefault();
      const next = {};
      if (!values.name.trim()) next.name = 'Enter your name.';
      if (!/^\d{8}$/.test(values.id)) next.id = 'Enter exactly 8 digits.';
      if (!rating) next.rating = 'Choose a rating.';
      setErrors(next);
      setSent('');
      if (Object.keys(next).length) return;
      setSent(values.name.trim());
      setRating('');
      setTopics([]);
      reset();
    }
    return h('form', { noValidate: true, onSubmit: submit },
      h(Field, { name: 'name', label: 'Student name', value: values.name, onChange: change, error: errors.name, required: true }),
      h(Field, { name: 'id', label: 'Student ID (8 digits)', value: values.id, onChange: change, error: errors.id, inputMode: 'numeric', required: true }),
      h(Group, { title: 'Rating', options: ['5 stars', '4 stars', '3 stars'], type: 'radio',
        name: 'rating', selected: [rating], onSelect: setRating }),
      errors.rating && h('p', { className: 'error', role: 'alert' }, errors.rating),
      h(Group, { title: 'Topics covered well (optional)', options: ['HTML', 'CSS', 'JavaScript', 'Git', 'React'],
        selected: topics, onSelect: item => setTopics(previous => toggle(previous, item)) }),
      h(Field, { name: 'comments', label: 'Comments (optional)', type: 'textarea', value: values.comments, onChange: change, maxLength: 300 }),
      h(Status, null, values.comments.length + ' / 300'),
      h('button', { disabled: !values.name.trim() || !values.id || !rating }, 'Submit practice feedback'),
      sent && h(Status, null, 'Thank you, ' + sent + '! Your practice feedback was accepted.'));
  }

  const registrationFields = [
    [['name', 'Name'], ['email', 'Email', 'email']],
    [['username', 'Username'], ['password', 'Practice password', 'password'], ['confirm', 'Confirm practice password', 'password']],
  ];

  const registrationStages = ['Identity', 'Account', 'Access'];

  function CampusPass({ values, complete }) {
    const initials = values.name.trim().split(/\s+/).filter(Boolean).slice(0, 2)
      .map(word => Array.from(word)[0].toUpperCase()).join('');
    return h('aside', { className: 'campus-pass', 'data-role': values.role, 'aria-label': 'Campus pass preview' },
      h('div', { className: 'pass-header' },
        h('span', null, 'ABINASH / CAMPUS PASS'),
        h('span', { className: 'pass-status' }, complete ? 'ISSUED' : 'PREVIEW')),
      h('div', { className: 'pass-identity' },
        h('span', { className: 'pass-monogram', 'aria-hidden': true }, initials || '—'),
        h('div', null, h('strong', null, values.name.trim() || 'Your name'),
          h('p', null, values.username ? '@' + values.username : 'Username pending'))),
      h('dl', null,
        h('div', null, h('dt', null, 'Access role'), h('dd', null, values.role)),
        h('div', null, h('dt', null, 'Newsletter'), h('dd', null, values.subscribe ? 'Subscribed' : 'Off'))));
  }

  function Registration({ onOpenProfile, demo }) {
    const initial = demo
      ? { name: 'Mina Park', email: 'mina@example.com', username: 'minapark', password: 'Practice123', confirm: 'Practice123', role: 'Student', subscribe: true }
      : { name: '', email: '', username: '', password: '', confirm: '', role: 'Student', subscribe: false };
    const [values, change, reset] = useFields(initial);
    const [step, setStep] = useState(0);
    const [touched, setTouched] = useState({});
    const [done, setDone] = useState(false);
    const errors = {
      name: values.name.trim().length < 2 ? 'Enter at least 2 characters.' : '',
      email: !emailPattern.test(values.email.trim()) ? 'Enter a valid email address.' : '',
      username: !/^\S{3,}$/.test(values.username) ? 'Use at least 3 characters with no spaces.' : '',
      password: values.password.length < 8 ? 'Use at least 8 characters.' : '',
      confirm: !values.confirm || values.confirm !== values.password ? 'Passwords must match.' : '',
    };
    const current = registrationFields[step] || [];
    const valid = current.every(([name]) => !errors[name]);
    function submit(event) {
      event.preventDefault();
      setTouched(previous => ({ ...previous, ...Object.fromEntries(current.map(([name]) => [name, true])) }));
      if (!valid) return;
      if (step < 2) { setStep(step + 1); return; }
      if (Object.values(errors).some(Boolean)) return;
      setDone(true);
    }
    if (done) return h('div', { className: 'registration-layout' },
      h('div', null,
        h(Status, null, 'Practice registration complete. Your campus pass is ready.'),
        h('p', null, 'Continue to the profile editor to complete your student profile.'),
        h('button', { type: 'button', onClick: () => onOpenProfile(values.name.trim()) }, 'Continue to profile'),
        h('button', { type: 'button', className: 'secondary', onClick: () => { reset(); setStep(0); setTouched({}); setDone(false); } }, 'Start again')),
      h(CampusPass, { values, complete: true }));
    return h('div', { className: 'registration-layout' },
      h('form', { noValidate: true, onSubmit: submit },
        demo && h('p', { className: 'preview' }, 'Demo data is prefilled. Review each step, then continue to the profile editor.'),
        h('ol', { className: 'registration-stages', 'aria-label': 'Registration steps' },
          registrationStages.map((label, index) => h('li', {
            key: label, 'aria-current': step === index ? 'step' : undefined, 'data-complete': index < step,
          }, h('span', { 'aria-hidden': true }, index < step ? '✓' : '0' + (index + 1)), ' ', label))),
        h('p', { className: 'registration-step' }, 'Step ' + (step + 1) + ' of 3'),
        ...current.map(([name, label, type]) => h(Field, { key: name, name, label, type, value: values[name], onChange: change,
          onBlur: () => setTouched(previous => ({ ...previous, [name]: true })),
          error: touched[name] ? errors[name] : '', required: true })),
        step === 2 && h(React.Fragment, null,
          h(Group, { title: 'Role', options: ['Student', 'TA', 'Instructor'], name: 'role',
            type: 'radio', selected: [values.role], onSelect: value => change({ target: { name: 'role', value } }) }),
          h('label', null, h('input', { name: 'subscribe', type: 'checkbox', checked: values.subscribe, onChange: change }), 'Subscribe to the newsletter'),
          h('div', { className: 'preview' }, h('h3', null, 'Review your details'),
            ...[['Name', values.name], ['Email', values.email], ['Username', values.username], ['Password', '•'.repeat(values.password.length)], ['Role', values.role], ['Newsletter', values.subscribe ? 'Yes' : 'No']]
              .map(([label, value]) => h('p', { key: label }, h('strong', null, label + ' · '), value)))),
        h('div', { className: 'actions' },
          step > 0 && h('button', { type: 'button', className: 'secondary', onClick: () => setStep(step - 1) }, 'Previous'),
          h('button', { type: 'submit' }, step < 2 ? 'Next' : 'Issue practice pass'))),
      h(CampusPass, { values }));
  }

  const majors = ['Computer Engineering', 'Software', 'Artificial Intelligence', 'Design'];
  function Profile({ registeredName, selectedSkills, onSaved }) {
    const [values, change, , setValues] = useFields({ name: registeredName || '', id: '', major: '', year: '', bio: '' });
    useEffect(() => { if (registeredName) setValues(previous => ({ ...previous, name: registeredName })); }, [registeredName]);
    const [photo, setPhoto] = useState(null);
    const [photoUrl, setPhotoUrl] = useState('');
    const [errors, setErrors] = useState({});
    const [saved, setSaved] = useState(null);
    const [showSaved, setShowSaved] = useState(false);
    const [draftSkill, setDraftSkill] = useState('');
    const [skills, setSkills] = useState([]);
    const fileInput = useRef(null);
    useEffect(() => {
      if (!photo) { setPhotoUrl(''); return; }
      const url = URL.createObjectURL(photo);
      setPhotoUrl(url);
      return () => URL.revokeObjectURL(url);
    }, [photo]);
    useEffect(() => {
      if (saved) return () => URL.revokeObjectURL(saved.url);
    }, [saved]);
    function importSkills() {
      setSkills(previous => {
        const existing = new Set(previous.map(skill => skill.toLowerCase()));
        return [...previous, ...selectedSkills.filter(skill => !existing.has(skill.toLowerCase()))];
      });
    }
    function addSkill() {
      const skill = draftSkill.trim();
      if (skill && !skills.some(value => value.toLowerCase() === skill.toLowerCase())) setSkills(previous => [...previous, skill]);
      setDraftSkill('');
    }
    const rules = [
      ['name', 'Name', Boolean(values.name.trim()), 'Enter your name.'],
      ['id', '10-digit student ID', /^\d{10}$/.test(values.id), 'Enter exactly 10 digits.'],
      ['major', 'Major', majors.includes(values.major), 'Choose your major.'],
      ['year', 'Year', ['1', '2', '3', '4'].includes(values.year), 'Choose your year.'],
      ['bio', 'Bio under 200 characters', Boolean(values.bio.trim()) && values.bio.length < 200, 'Enter a bio between 1 and 199 characters.'],
      ['photo', 'Profile photo', Boolean(photo && photo.type.startsWith('image/') && photo.size <= 5 * 1024 * 1024), 'Choose an image file smaller than 5 MB.'],
    ];
    const ready = rules.filter(rule => rule[2]).length;
    const preview = showSaved && saved ? saved : { ...values, skills, url: photoUrl };
    function submit(event) {
      event.preventDefault();
      const next = Object.fromEntries(rules.filter(rule => !rule[2]).map(([key, , , message]) => [key, message]));
      setErrors(next);
      if (Object.keys(next).length) {
        const form = event.currentTarget;
        requestAnimationFrame(() => form.querySelector('[aria-invalid="true"]')?.focus());
        return;
      }
      setSaved({ ...values, skills: [...skills], url: URL.createObjectURL(photo) });
      setShowSaved(true);
      onSaved();
    }
    function downloadCard() {
      if (!saved) return;
      const escape = value => String(value).replace(/[&<>"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]);
      const details = [saved.name, saved.major + ' · Year ' + saved.year, saved.bio, saved.skills.join(' · ')]
        .flatMap(line => line.match(/.{1,48}/gu) || []);
      const lines = details.map((line, index) => '<text x="32" y="' + (104 + index * 28) + '">' + escape(line) + '</text>').join('');
      const height = 130 + details.length * 28;
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="' + height + '" viewBox="0 0 720 ' + height + '"><rect width="720" height="' + height + '" rx="20" fill="#202b36"/><rect x="32" y="28" width="42" height="4" fill="#c65f45"/><text x="90" y="38" fill="#f3efe6" font-family="sans-serif" font-size="15">ABINASH / STUDENT PROFILE</text><g fill="#fffdf8" font-family="sans-serif" font-size="20">' + lines + '</g></svg>';
      const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
      const link = document.createElement('a');
      link.href = url; link.download = 'week13-student-profile.svg'; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    return h('div', { className: 'profile-grid' },
      h('form', { noValidate: true, onSubmit: submit },
        registeredName && h('div', { className: 'preview' },
          h('h3', null, 'Registration details'),
          h('p', null, 'Registered as ' + registeredName),
          h('button', { type: 'button', className: 'secondary', disabled: values.name === registeredName,
            onClick: () => change({ target: { name: 'name', value: registeredName } }) }, 'Use registered name')),
        ...[['name', 'Name', {}], ['id', 'Student ID (10 digits)', { inputMode: 'numeric' }],
          ['major', 'Major', { options: [['', 'Choose a major'], ...majors.map(major => [major, major])] }],
        ].map(([name, label, extra]) => h(Field, { key: name, name, label, ...extra, value: values[name], onChange: change, error: errors[name], required: true })),
        h(Group, { title: 'Year', options: ['1', '2', '3', '4'], name: 'year', type: 'radio',
          selected: [values.year], onSelect: value => change({ target: { name: 'year', value } }) }),
        errors.year && h('p', { className: 'error', role: 'alert' }, errors.year),
        h(Field, { name: 'bio', label: 'Bio (under 200 characters)', type: 'textarea', value: values.bio, onChange: change, error: errors.bio, maxLength: 199, required: true }),
        h(Status, null, values.bio.length + ' / 199 characters'),
        h('div', { className: 'field' },
          h('label', { htmlFor: 'profile-photo' }, 'Profile photo (maximum 5 MB)'),
          h('input', { id: 'profile-photo', type: 'file', accept: 'image/*', ref: fileInput, required: true,
            'aria-invalid': Boolean(errors.photo), 'aria-describedby': errors.photo ? 'photo-error' : undefined,
            onChange: () => { const file = fileInput.current.files[0]; setPhoto(file?.type.startsWith('image/') && file.size <= 5 * 1024 * 1024 ? file : null); } }),
          errors.photo && h('small', { className: 'error', id: 'photo-error', role: 'alert' }, errors.photo),
          photoUrl && h('img', { className: 'avatar', src: photoUrl, alt: 'Selected profile photo' })),
        h('div', { className: 'field' },
          h('label', { htmlFor: 'skill-tag' }, 'Skill tag (optional)'),
          h('input', { id: 'skill-tag', value: draftSkill, maxLength: 30, onChange: event => setDraftSkill(event.target.value),
            onKeyDown: event => { if (event.key === 'Enter') { event.preventDefault(); addSkill(); } } })),
        h('div', { className: 'actions' },
          h('button', { type: 'button', className: 'secondary', onClick: addSkill, disabled: !draftSkill.trim() }, 'Add skill'),
          h('button', { type: 'button', className: 'secondary', onClick: importSkills,
            disabled: !selectedSkills.some(skill => !skills.some(item => item.toLowerCase() === skill.toLowerCase())) },
            'Import checklist skills (' + selectedSkills.length + ')')),
        h('div', { className: 'tags' }, skills.map(skill => h('button', { key: skill, type: 'button',
          'aria-label': 'Remove ' + skill, className: 'secondary', onClick: () => setSkills(previous => previous.filter(item => item !== skill)) }, skill + ' ×'))),
        h('button', null, 'Save profile')),
      h('aside', { className: 'profile-studio', 'aria-label': 'Profile preview and completion' },
        h('div', { className: 'profile-card-shell' },
          h('div', { className: 'profile-card-top' }, h('p', null, 'STUDENT PROFILE'), h('span', null, showSaved && saved ? 'Saved snapshot' : 'Live draft')),
          preview.url ? h('img', { className: 'avatar', src: preview.url, alt: 'Profile photo' }):
            h('div', { className: 'profile-monogram', 'aria-hidden': true }, Array.from(preview.name.trim())[0]?.toUpperCase() || '—'),
          h('h3', null, preview.name || 'Your name'),
          h('p', null, [preview.major, preview.year && 'Year ' + preview.year].filter(Boolean).join(' · ') || 'Major and year'),
          preview.id && h('p', null, 'ID ' + preview.id),
          h('p', { className: 'bio' }, preview.bio || 'Your bio appears here as you type.'),
          h('div', { className: 'profile-chip-list' }, preview.skills.map(skill => h('span', { key: skill }, skill)))),
        saved && h('div', { className: 'actions' },
          h('button', { type: 'button', className: 'secondary', onClick: () => setShowSaved(previous => !previous) }, showSaved ? 'View live draft' : 'View saved card'),
          h('button', { type: 'button', onClick: downloadCard }, 'Download profile card'),
          h('small', null, 'The downloadable card contains profile text and skills, not your photo or student ID.')),
        h('div', { className: 'profile-checks' },
          h('h3', null, 'Profile completion'),
          h(Status, null, ready + ' of ' + rules.length + ' requirements met'),
          h('progress', { max: rules.length, value: ready, 'aria-label': 'Profile completion' }),
          h('ul', null, rules.map(([key, label, valid]) => h('li', { key, 'data-ready': valid }, (valid ? '✓ ' : '○ ') + label))))));
  }


  function ProfileExport({ onExported }) {
    const [values, change] = useFields({
      name: 'Abinash Lamichhane',
      program: 'Computer Engineering',
      year: '2',
      headline: 'Learning, building, and improving one project at a time.',
      skills: ['React', 'JavaScript', 'Git'],
      accent: '#6554c0',
    });
    const [downloaded, setDownloaded] = useState(false);
    const palette = [
      ['Violet', '#6554c0'],
      ['Forest', '#26765d'],
      ['Coral', '#c76550'],
      ['Ocean', '#34749a'],
    ];
    function updateSkill(skill) {
      change({ target: { name: 'skills', value: toggle(values.skills, skill) } });
      setDownloaded(false);
    }
    function downloadCard() {
      const safe = value => String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
      })[character]);
      const name = safe(values.name.trim() || 'Student name');
      const program = safe(values.program.trim() || 'Your programme');
      const headline = safe(values.headline.trim() || 'A short introduction goes here.');
      const skills = values.skills.map(safe);
      const chips = skills.map((skill, index) => {
        const x = 44 + (index % 3) * 218;
        const y = 316 + Math.floor(index / 3) * 48;
        return '<rect x="' + x + '" y="' + y + '" width="194" height="34" rx="17" fill="#ffffff" fill-opacity=".13"/>' +
          '<text x="' + (x + 14) + '" y="' + (y + 22) + '" fill="#ffffff" font-family="Arial,sans-serif" font-size="15">' + skill + '</text>';
      }).join('');
      const initials = safe(Array.from(values.name.trim()).filter((char, index) => index === 0 || values.name.trim()[index - 1] === ' ').slice(0, 2).join('').toUpperCase() || 'ST');
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="760" height="430" viewBox="0 0 760 430">' +
        '<rect width="760" height="430" rx="28" fill="#202033"/>' +
        '<rect x="0" y="0" width="15" height="430" rx="7" fill="' + values.accent + '"/>' +
        '<circle cx="655" cy="88" r="125" fill="' + values.accent + '" fill-opacity=".18"/>' +
        '<text x="44" y="54" fill="#c9c4dc" font-family="Arial,sans-serif" font-size="13" letter-spacing="3">STUDENT PROFILE / WEEK 13</text>' +
        '<circle cx="91" cy="153" r="45" fill="' + values.accent + '"/>' +
        '<text x="91" y="162" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="27" font-weight="700">' + initials + '</text>' +
        '<text x="158" y="139" fill="#ffffff" font-family="Arial,sans-serif" font-size="31" font-weight="700">' + name + '</text>' +
        '<text x="158" y="174" fill="#c9c4dc" font-family="Arial,sans-serif" font-size="17">' + program + ' · Year ' + safe(values.year) + '</text>' +
        '<text x="44" y="250" fill="#f4f1fb" font-family="Arial,sans-serif" font-size="17">' + headline + '</text>' +
        '<text x="44" y="292" fill="#c9c4dc" font-family="Arial,sans-serif" font-size="12" letter-spacing="2">SKILLS &amp; INTERESTS</text>' +
        chips +
        '<text x="44" y="405" fill="#aaa4c2" font-family="Arial,sans-serif" font-size="11">CREATED IN ABINASH’S WEEK 13 PROFILE CARD STUDIO</text>' +
        '</svg>';
      const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'student-profile-card.svg';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1200);
      setDownloaded(true);
      onExported();
    }
    return h('div', { className: 'profile-export-grid' },
      h('form', { onSubmit: event => { event.preventDefault(); downloadCard(); } },
        h('p', { className: 'preview' }, 'Build a separate shareable student card. Edit the details and choose a theme; the preview updates as you type.'),
        h(Field, { label: 'Student name', name: 'name', value: values.name, onChange: event => { change(event); setDownloaded(false); }, maxLength: 60 }),
        h(Field, { label: 'Programme', name: 'program', value: values.program, onChange: event => { change(event); setDownloaded(false); }, maxLength: 60 }),
        h(Field, { label: 'Year of study', name: 'year', options: [['1','Year 1'],['2','Year 2'],['3','Year 3'],['4','Year 4']], value: values.year, onChange: event => { change(event); setDownloaded(false); } }),
        h(Field, { label: 'Short introduction', name: 'headline', type: 'textarea', value: values.headline, onChange: event => { change(event); setDownloaded(false); }, maxLength: 110 }),
        h('fieldset', null,
          h('legend', null, 'Choose card accent'),
          h('div', { className: 'choices' }, palette.map(([label, color]) =>
            h('label', { key: color }, h('input', { type: 'radio', name: 'accent', checked: values.accent === color,
              onChange: () => { change({ target: { name: 'accent', value: color } }); setDownloaded(false); } }), label)))),
        h('fieldset', null,
          h('legend', null, 'Skills to display'),
          h('div', { className: 'choices' }, ['React','JavaScript','HTML','CSS','Python','Git','Problem solving'].map(skill =>
            h('label', { key: skill }, h('input', { type: 'checkbox', checked: values.skills.includes(skill),
              onChange: () => updateSkill(skill) }), skill)))),
        h('button', { type: 'submit' }, 'Download profile card (SVG)'),
        downloaded && h(Status, null, 'Your profile card export has been prepared. You can open the SVG in a browser or insert it into a document.')),
      h('aside', { className: 'export-preview-wrap', 'aria-label': 'Live downloadable card preview' },
        h('div', { className: 'export-card', style: { '--export-accent': values.accent } },
          h('p', { className: 'export-kicker' }, 'STUDENT PROFILE / WEEK 13'),
          h('div', { className: 'export-person' },
            h('span', { className: 'export-initials' }, Array.from(values.name.trim()).filter((char, index) => index === 0 || values.name.trim()[index - 1] === ' ').slice(0, 2).join('').toUpperCase() || 'ST'),
            h('div', null, h('h3', null, values.name || 'Student name'),
              h('p', null, (values.program || 'Your programme') + ' · Year ' + values.year))),
          h('p', { className: 'export-headline' }, values.headline || 'A short introduction goes here.'),
          h('span', { className: 'export-skills-label' }, 'SKILLS & INTERESTS'),
          h('div', { className: 'export-skills' }, values.skills.length
            ? values.skills.map(skill => h('span', { key: skill }, skill))
            : h('small', null, 'Choose skills to show them here.')),
          h('p', { className: 'export-footer' }, 'CREATED IN THE WEEK 13 PROFILE CARD STUDIO'))));
  }

  const components = [Counter, Contact, Skills, Feedback, Registration, Profile, ProfileExport];
  function activeExercise() {
    const id = location.hash.slice(1);
    return tasks.some(([key]) => key === id) ? id : tasks[0][0];
  }

  function Lab() {
    const [active, setActive] = useState(activeExercise);
    const [selectedSkills, setSelectedSkills] = useState([]);
    const [registeredName, setRegisteredName] = useState('');
    const [demoRun, setDemoRun] = useState(0);
    const [demoMode, setDemoMode] = useState(false);
    const [profileSaved, setProfileSaved] = useState(false);
    const [cardExported, setCardExported] = useState(false);
    function openExercise(id) {
      setActive(id);
      location.hash = id;
      requestAnimationFrame(() => document.getElementById(id + '-title')?.focus());
    }
    function startDemo() {
      setDemoMode(true);
      setDemoRun(value => value + 1);
      setRegisteredName('');
      setProfileSaved(false);
      setCardExported(false);
      setSelectedSkills(['React', 'Git']);
      openExercise('registration');
    }
    function openProfile(name) { setRegisteredName(name); openExercise('profile'); }
    const exerciseProps = {
      skills: { selected: selectedSkills, setSelected: setSelectedSkills },
      registration: { onOpenProfile: openProfile, demo: demoMode },
      profile: { registeredName, selectedSkills, onSaved: () => setProfileSaved(true) },
      export: { onExported: () => setCardExported(true) },
    };
    useEffect(() => {
      const sync = () => setActive(activeExercise());
      window.addEventListener('hashchange', sync);
      return () => window.removeEventListener('hashchange', sync);
    }, []);
    return h(React.Fragment, null,
      h('section', { className: 'checkin-hero', 'aria-labelledby': 'checkin-title' },
        h('div', null,
          h('span', { className: 'eyebrow' }, 'WEEK 13 / REACT FORMS'),
          h('h2', { id: 'checkin-title' }, 'Campus Check-in'),
          h('p', null, 'Follow one student journey: complete registration, carry details into a profile, add skills, and save a profile card.'),
          h('div', { className: 'checkin-actions' },
            h('button', { type: 'button', onClick: startDemo }, demoMode ? 'Restart guided demo' : 'Try guided demo'),
            h('button', { type: 'button', className: 'secondary', onClick: () => openExercise('registration') }, 'Open registration'),
            demoMode && h('button', { type: 'button', className: 'secondary', onClick: () => {
              setDemoMode(false); setDemoRun(value => value + 1); setRegisteredName(''); setProfileSaved(false);
              setCardExported(false); setSelectedSkills([]); openExercise('registration');
            } }, 'Exit demo'))),
        h('aside', { className: 'checkin-status', 'aria-label': 'Campus check-in progress' },
          h('h3', null, 'Journey progress'),
          h('ol', null,
            h('li', null, 'Registration handoff', h('strong', { 'data-done': Boolean(registeredName) }, registeredName ? 'Complete' : 'Pending')),
            h('li', null, 'Skills selected', h('strong', { 'data-done': selectedSkills.length > 0 }, String(selectedSkills.length))),
            h('li', null, 'Profile saved', h('strong', { 'data-done': profileSaved }, profileSaved ? 'Complete' : 'Pending')),
            h('li', null, 'Profile card exported', h('strong', { 'data-done': cardExported }, cardExported ? 'Complete' : 'Pending'))))),
      h('div', { className: 'lab-layout' },
        h('nav', { className: 'lab-nav', 'aria-label': 'Exercises' },
          [['Practice', tasks.slice(0, 3)], ['Challenges', tasks.slice(3, 5)], ['Homework', tasks.slice(5)]]
            .map(([title, exercises]) => h('div', { className: 'exercise-group', key: title },
              h('h2', null, title),
              h('ul', null, exercises.map(([id, label]) =>
                h('li', { key: id }, h('a', { href: '#' + id, 'aria-current': id === active ? 'location' : undefined }, label))))))),
        h('div', { className: 'exercise-workspace' }, tasks.map(([id, label], index) =>
          h('section', { key: id, id, hidden: id !== active, className: 'card', 'aria-labelledby': id + '-title' },
            h('h2', { id: id + '-title', tabIndex: -1 }, label),
            h(components[index], { ...exerciseProps[id], key: id === 'profile' || id === 'registration' ? demoRun : id }))))));
  }

  function HomepagePicker() {
    const [chosen, setChosen] = useState(tasks[5][0]);
    return h('p', null,
      h('label', null, 'Jump to a React exercise ', h('select', { value: chosen, onChange: event => setChosen(event.target.value) },
        tasks.map(([id, label]) => h('option', { key: id, value: id }, label)))),
      ' ', h('a', { href: 'week13/#' + chosen }, 'Open exercise ↗'));
  }

  const lab = document.getElementById('week13-lab');
  const picker = document.getElementById('week13-picker');
  if (lab) {
    ReactDOM.createRoot(lab).render(h(Lab));
    if (location.hash) {
      const observer = new MutationObserver(() => {
        const section = document.getElementById(location.hash.slice(1));
        if (section && !section.hidden) { section.scrollIntoView({ block: 'nearest' }); observer.disconnect(); }
      });
      observer.observe(lab, { childList: true, subtree: true });
    }
  }
  if (picker) ReactDOM.createRoot(picker).render(h(HomepagePicker));
})();
