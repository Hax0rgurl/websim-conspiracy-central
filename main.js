const navButtons = document.querySelectorAll('#main-nav button');
const sections = document.querySelectorAll('.section');
const theoryForm = document.getElementById('theory-form');
const theoriesContainer = document.querySelector('.theory-list');

function navigate(sectionId) {
  sections.forEach(sec => sec.classList.remove('active'));
  navButtons.forEach(btn => btn.classList.remove('active'));

  document.getElementById(sectionId).classList.add('active');
  document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => navigate(btn.dataset.section));
});

theoryForm.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(theoryForm);
  const title = fd.get('title');
  const description = fd.get('description');
  const evidenceRaw = fd.get('evidence');
  const evidence = evidenceRaw.split('\n').filter(e => e.trim().startsWith('-')).map(e => `<li>${e.trim().substring(1).trim()}</li>`).join('');

  const newTheory = document.createElement('article');
  newTheory.className = 'theory';
  newTheory.innerHTML = `
    <h3>${title}</h3>
    <p>${description}</p>
    <details>
      <summary>Evidence</summary>
      <ul>${evidence}</ul>
    </details>
  `;
  theoriesContainer.prepend(newTheory);
  theoryForm.reset();
  navigate('theories');
});

