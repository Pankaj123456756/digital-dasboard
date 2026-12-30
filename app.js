const pages = { projects: document.querySelector('#projects-page'), detail: document.querySelector('#detail-page'), newProject: document.querySelector('#new-project-page'), analysis: document.querySelector('#analysis-page'), editProject: document.querySelector('#edit-project-page'), addItem: document.querySelector('#add-item-page'), home: document.querySelector('#home-page'), documents: document.querySelector('#documents-page'), progress: document.querySelector('#progress-page'), itemsCost: document.querySelector('#itemsCost-page'), materials: document.querySelector('#materials-page'), recordDelivery: document.querySelector('#recordDelivery-page'), payments: document.querySelector('#payments-page'), recordPayment: document.querySelector('#recordPayment-page'), siteReports: document.querySelector('#siteReports-page'), approvals: document.querySelector('#approvals-page'), masters: document.querySelector('#masters-page'), users: document.querySelector('#users-page'), inviteUser: document.querySelector('#inviteUser-page'), settings: document.querySelector('#settings-page') };
function showPage(name) {
  if (!pages[name]) return;
  renderAggregatePages();
  Object.values(pages).forEach(page => page.classList.remove('active-page'));
  pages[name].classList.add('active-page');
  closeNotifications();
  closeProfileMenu();
  document.querySelectorAll('[data-page]').forEach(item => item.classList.toggle('active', item.dataset.page === name));
  document.querySelectorAll('.header-page-nav [data-page]').forEach(item => item.classList.toggle('active', item.dataset.page === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('[data-page]').forEach(item => item.addEventListener('click', () => showPage(item.dataset.page)));
const notificationToggle = document.querySelector('#notification-toggle');
const notificationsPanel = document.querySelector('#notifications-panel');
function closeNotifications() { if (notificationsPanel) notificationsPanel.hidden = true; if (notificationToggle) notificationToggle.setAttribute('aria-expanded', 'false'); }
notificationToggle?.addEventListener('click', () => { const open = notificationsPanel.hidden; notificationsPanel.hidden = !open; notificationToggle.setAttribute('aria-expanded', String(open)); });
document.querySelector('#notifications-mark-read')?.addEventListener('click', () => { document.querySelectorAll('.notification-dot').forEach(dot => dot.remove()); const count = document.querySelector('#notification-count'); count.hidden = true; notificationToggle.setAttribute('aria-label', 'Notifications, none unread'); });
document.addEventListener('click', event => { if (!event.target.closest('.notifications-wrap')) closeNotifications(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeNotifications(); });
const profileToggle = document.querySelector('#profile-toggle');
const profilePanel = document.querySelector('#profile-panel');
function closeProfileMenu() { if (profilePanel) profilePanel.hidden = true; if (profileToggle) profileToggle.setAttribute('aria-expanded', 'false'); }
profileToggle?.addEventListener('click', () => { const open = profilePanel.hidden; profilePanel.hidden = !open; profileToggle.setAttribute('aria-expanded', String(open)); });
document.addEventListener('click', event => { if (!event.target.closest('.account-menu')) closeProfileMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeProfileMenu(); });
document.querySelector('#document-upload')?.addEventListener('click', () => { const input = document.createElement('input'); input.type = 'file'; input.multiple = true; input.click(); });
document.querySelectorAll('#documents-page tbody tr').forEach(row => row.dataset.search = row.textContent.toLowerCase());
document.querySelector('#document-search')?.addEventListener('input', event => { const q = event.target.value.toLowerCase().trim(); document.querySelectorAll('#documents-page tbody tr').forEach(row => row.hidden = !row.dataset.search.includes(q)); });
document.querySelectorAll('.approval-action').forEach(button => button.addEventListener('click', () => { const row = button.closest('tr'); const approved = confirm(`Approve “${row.cells[0].textContent}” for ${row.cells[1].textContent}?`); if (approved) { row.cells[5].innerHTML = '<span class="status completed-status">Approved</span>'; } }));
['site-report-add','master-add'].forEach(id => document.querySelector(`#${id}`)?.addEventListener('click', () => alert('This entry form is ready to connect to your project records.')));
document.querySelector('#material-add')?.addEventListener('click', () => { prepareDeliveryForm(); showPage('recordDelivery'); });
document.querySelector('#user-add')?.addEventListener('click', () => showPage('inviteUser'));
document.querySelector('#payment-add')?.addEventListener('click', () => { preparePaymentForm(); showPage('recordPayment'); });
document.querySelector('#settings-save')?.addEventListener('click', () => alert('Settings saved.'));
document.querySelectorAll('.view-detail').forEach(button => button.addEventListener('click', () => showPage('detail')));
document.querySelectorAll('#projects-table tbody tr').forEach(row => row.addEventListener('click', event => { if (!event.target.closest('button')) showPage('detail'); }));
document.querySelectorAll('#detail-page .item-panel tbody tr').forEach(row => row.addEventListener('click', () => showPage('detail')));
document.querySelectorAll('.primary-btn').forEach(button => { if (button.textContent.includes('Edit Project')) button.addEventListener('click', () => showPage('editProject')); });
const projectSearch = document.querySelector('#project-search');
const projectFilterToggle = document.querySelector('#project-filter-toggle');
const projectFilterPanel = document.querySelector('#project-filter-panel');
const projectStatusFilter = document.querySelector('#project-status-filter');
const projectLocationFilter = document.querySelector('#project-location-filter');
document.querySelectorAll('#projects-table tbody tr').forEach(row => {
  row.dataset.projectStatus = row.querySelector('.status')?.textContent.trim() || '';
  row.dataset.projectLocation = row.cells[3]?.textContent.replace(/[^a-zA-Z ]/g, '').trim() || '';
});
function fillProjectFilterOptions(select, values) { [...new Set(values.filter(Boolean))].sort().forEach(value => select.add(new Option(value, value))); }
fillProjectFilterOptions(projectStatusFilter, [...document.querySelectorAll('#projects-table tbody tr')].map(row => row.dataset.projectStatus));
fillProjectFilterOptions(projectLocationFilter, [...document.querySelectorAll('#projects-table tbody tr')].map(row => row.dataset.projectLocation));
function applyProjectFilters() {
  const query = projectSearch.value.toLowerCase().trim();
  const status = projectStatusFilter.value;
  const location = projectLocationFilter.value;
  document.querySelectorAll('#projects-table tbody tr').forEach(row => {
    const matchesQuery = row.dataset.project.toLowerCase().includes(query);
    const matchesStatus = !status || row.dataset.projectStatus === status;
    const matchesLocation = !location || row.dataset.projectLocation === location;
    row.hidden = !(matchesQuery && matchesStatus && matchesLocation);
  });
}
projectSearch.addEventListener('input', applyProjectFilters);
projectFilterToggle.addEventListener('click', () => { const open = projectFilterPanel.hidden; projectFilterPanel.hidden = !open; projectFilterToggle.setAttribute('aria-expanded', String(open)); });
document.querySelector('#project-filter-apply').addEventListener('click', () => { applyProjectFilters(); projectFilterPanel.hidden = true; projectFilterToggle.setAttribute('aria-expanded', 'false'); });
document.querySelector('#project-filter-reset').addEventListener('click', () => { projectSearch.value = ''; projectStatusFilter.value = ''; projectLocationFilter.value = ''; applyProjectFilters(); });
document.addEventListener('click', event => { if (!event.target.closest('.project-filter-wrap')) { projectFilterPanel.hidden = true; projectFilterToggle.setAttribute('aria-expanded', 'false'); } });
document.addEventListener('keydown', event => { if (event.key === 'Escape') { projectFilterPanel.hidden = true; projectFilterToggle.setAttribute('aria-expanded', 'false'); projectFilterToggle.focus(); } });
document.querySelector('#new-project').addEventListener('click', () => showPage('newProject'));
const newProjectForm = document.querySelector('#new-project-form');
const amountInput = newProjectForm.querySelector('[name="amount"]');
const paidInput = newProjectForm.querySelector('[name="paid"]');
function formatInr(value) { return `₹ ${Number(value || 0).toLocaleString('en-IN')}`; }
function updateBalance() { document.querySelector('#balance-preview').textContent = formatInr(Math.max(0, Number(amountInput.value || 0) - Number(paidInput.value || 0))); }
amountInput.addEventListener('input', updateBalance); paidInput.addEventListener('input', updateBalance);
newProjectForm.addEventListener('submit', event => { event.preventDefault(); createNewProject(); });
document.querySelector('#export-report').addEventListener('click', () => alert('Report export is ready to connect to PDF/Excel generation.'));
const editProjectForm = document.querySelector('#edit-project-form');
const editAmount = editProjectForm.querySelector('[name="editAmount"]');
const editPaid = editProjectForm.querySelector('[name="editPaid"]');
const editProgress = document.querySelector('#edit-progress');
function updateEditSummary() { document.querySelector('#edit-balance-preview').textContent = formatInr(Math.max(0, Number(editAmount.value || 0) - Number(editPaid.value || 0))); document.querySelector('#edit-progress-value').textContent = `${editProgress.value}%`; }
editAmount.addEventListener('input', updateEditSummary); editPaid.addEventListener('input', updateEditSummary); editProgress.addEventListener('input', updateEditSummary);
editProjectForm.addEventListener('submit', event => { event.preventDefault(); const project = projectCatalog[selectedProjectKey]; if (project) { const value = name => editProjectForm.querySelector(`[name="${name}"]`).value; project.name = value('editProjectName'); project.client = value('editClient'); project.location = value('editLocation'); project.total = Number(value('editAmount') || 0).toLocaleString('en-IN'); project.paid = Number(value('editPaid') || 0).toLocaleString('en-IN'); project.balance = Math.max(0, Number(value('editAmount') || 0) - Number(value('editPaid') || 0)).toLocaleString('en-IN'); project.status = value('editStatus'); project.progress = Number(document.querySelector('#edit-progress').value); syncDashboardData(selectedProjectKey); const picker = document.querySelector('#item-project-select'); if (picker) { const option = picker.querySelector(`option[value="${selectedProjectKey}"]`); if (option) option.textContent = `${project.name} (${project.code})`; } } alert('Project updated successfully.'); showPage('detail'); });
const projectCatalog = {
  agl: { name: 'Airport AGL Upgradation', code: 'JCC-AGL-001', location: 'Rajkot', total: '5,00,00,000', paid: '3,25,00,000', balance: '1,75,00,000', progress: 65, items: [['Supply of AGL Cable (XLPE)','Meter','10,000','150.00','15,00,000','9,00,000','6,00,000',60],['Installation of AGL Lights','Nos.','500','4,000.00','20,00,000','14,00,000','6,00,000',70],['CCR & Control System','Set','1','25,00,000.00','25,00,000','15,00,000','10,00,000',60],['Earth Work & Ducting','Meter','5,000','200.00','10,00,000','7,00,000','3,00,000',70]] },
  telecom: { name: 'Telecom Tower Installation', code: 'JCC-TEL-002', location: 'Hisar', total: '2,40,00,000', paid: '1,20,00,000', balance: '1,20,00,000', progress: 50, items: [['Tower Foundation Work','Nos.','12','2,50,000.00','30,00,000','15,00,000','15,00,000',50],['Tower Structure Installation','Nos.','12','6,00,000.00','72,00,000','36,00,000','36,00,000',50],['Antenna & Cable Setup','Set','12','3,00,000.00','36,00,000','18,00,000','18,00,000',45]] },
  substation: { name: 'Electrical Substation 220 KV', code: 'JCC-EL-003', location: 'Bikaner', total: '8,00,00,000', paid: '6,40,00,000', balance: '1,60,00,000', progress: 80, items: [['Transformer Installation','Nos.','2','1,50,00,000.00','3,00,00,000','2,40,00,000','60,00,000',80],['Control Room Civil Work','Sq. Mtr.','2,500','8,000.00','2,00,00,000','1,60,00,000','40,00,000',80],['Cable Trenching & Laying','Meter','8,000','3,750.00','3,00,00,000','2,40,00,000','60,00,000',75]] },
  facility: { name: 'Airport Facility Management', code: 'JCC-FM-004', location: 'Jaipur', total: '3,60,00,000', paid: '3,60,00,000', balance: '0', progress: 100, items: [['Facility Operations','Month','12','15,00,000.00','1,80,00,000','1,80,00,000','0',100],['Electrical Maintenance','Month','12','8,00,000.00','96,00,000','96,00,000','0',100],['Ground Support Services','Month','12','7,00,000.00','84,00,000','84,00,000','0',100]] }
};
let selectedProjectKey = 'agl';
function editDateValue(value) { if (!value) return ''; if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value; const date = new Date(value); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; }
function amountValue(value) { return String(value || '').replace(/[^0-9.]/g, ''); }
function syncEditForm(key) { const project = projectCatalog[key]; if (!project) return; selectedProjectKey = key; const set = (name, value) => { const field = document.querySelector(`[name="${name}"]`); if (field) field.value = value ?? ''; }; set('editProjectName', project.name); set('editProjectCode', project.code); set('editClient', project.client); set('editLocation', project.location); set('editAmount', amountValue(project.total)); set('editPaid', amountValue(project.paid)); set('editManager', 'Pankaj Sharma'); set('editStatus', project.status); set('editStartDate', editDateValue(project.start)); set('editEndDate', editDateValue(project.end)); const progress = document.querySelector('#edit-progress'); if (progress) progress.value = project.progress; updateEditSummary(); }
function projectFromRow(row) { const code = row?.children[2]?.textContent.trim(); const entry = Object.entries(projectCatalog).find(([, project]) => project.code === code); if (entry) { selectedProjectKey = entry[0]; const picker = document.querySelector('#item-project-select'); if (picker) { picker.value = entry[0]; picker.dispatchEvent(new Event('change')); } else syncDashboardData(selectedProjectKey); } }
document.querySelectorAll('#projects-table tbody tr').forEach(row => row.addEventListener('click', () => projectFromRow(row)));
document.querySelectorAll('.view-detail').forEach(button => button.addEventListener('click', () => projectFromRow(button.closest('tr'))));
document.querySelectorAll('.edit-project-action').forEach(button => button.addEventListener('click', event => {
  event.stopPropagation();
  const row = button.closest('tr');
  projectFromRow(row);
  syncEditForm(selectedProjectKey);
  showPage('editProject');
}));
document.querySelectorAll('.primary-btn').forEach(button => { if (button.textContent.includes('Edit Project')) button.addEventListener('click', () => { syncEditForm(selectedProjectKey); showPage('editProject'); }); });
document.querySelectorAll('.primary-btn').forEach(button => { if (button.textContent.includes('Add Item')) button.addEventListener('click', () => { syncAddItemForm(selectedProjectKey); showPage('addItem'); }); });
function createNewProject() { const value = name => newProjectForm.querySelector(`[name="${name}"]`).value.trim(); const key = `project-${Date.now()}`; const total = Number(value('amount') || 0); const paid = Number(value('paid') || 0); const project = { name: value('projectName'), code: value('projectCode'), location: value('location'), client: value('client'), start: value('startDate'), end: value('endDate'), status: value('status') || 'In Progress', total: total.toLocaleString('en-IN'), paid: paid.toLocaleString('en-IN'), balance: Math.max(0, total - paid).toLocaleString('en-IN'), progress: 0, items: [] }; projectCatalog[key] = project; const picker = document.querySelector('#item-project-select'); if (picker) { const option = document.createElement('option'); option.value = key; option.textContent = `${project.name} (${project.code})`; picker.appendChild(option); picker.value = key; picker.dispatchEvent(new Event('change')); } syncEditForm(key); renderAggregatePages(); alert('Project created. You can now edit its details from the Project Dashboard.'); }
Object.assign(projectCatalog.agl, { client: 'Airport Authority of India', start: '01 Apr 2026', end: '31 Mar 2027', status: 'In Progress' });
Object.assign(projectCatalog.telecom, { client: 'Bharat Telecom Services', start: '15 May 2026', end: '30 Nov 2027', status: 'In Progress' });
Object.assign(projectCatalog.substation, { client: 'Rajasthan Power Corporation', start: '01 Jun 2026', end: '31 Dec 2027', status: 'In Progress' });
Object.assign(projectCatalog.facility, { client: 'Jaipur International Airport', start: '01 Apr 2025', end: '31 Mar 2026', status: 'Completed' });
try { const savedProjects = JSON.parse(localStorage.getItem('jcc-project-catalog') || 'null'); if (savedProjects && typeof savedProjects === 'object') Object.assign(projectCatalog, savedProjects); } catch (error) { console.warn('Saved project data could not be loaded.', error); }
function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]); }
function projectProgress(project) {
  return Number(project.progress || 0);
}
function updateProjectPayment(project, delta) { const nextPaid = Math.max(0, Number(amountValue(project.paid)) + Number(delta || 0)); project.paid = nextPaid.toLocaleString('en-IN'); project.balance = Math.max(0, Number(amountValue(project.total)) - nextPaid).toLocaleString('en-IN'); }
function updateProjectProgressFromItems(project) { const items = (project.items || []).map(item => ({ cost: Number(amountValue(item[4])), progress: Number(item[7] || 0) })).filter(item => item.cost > 0); if (!items.length) return; const total = items.reduce((sum, item) => sum + item.cost, 0); project.progress = Math.round(items.reduce((sum, item) => sum + item.cost * item.progress / 100, 0) / total * 100); }
function renderAggregatePages() {
  try { localStorage.setItem('jcc-project-catalog', JSON.stringify(projectCatalog)); } catch (error) { console.warn('Project data could not be saved in this browser.', error); }
  const entries = Object.entries(projectCatalog);
  const allProjects = entries.map(([key, project]) => ({ key, project }));
  const itemRows = allProjects.flatMap(({ project }) => (project.items || []).map(item => ({ project, item })));
  const progressBody = document.querySelector('#progress-page tbody');
  if (progressBody) progressBody.innerHTML = itemRows.map(({ project, item }) => `<tr><td>${escapeHtml(item[0])}</td><td>${escapeHtml(project.code)}</td><td>${formatInr(amountValue(item[4]))}</td><td><div class="progress-cell"><i style="width:${Number(item[7] || 0)}%"></i><span>${Number(item[7] || 0)}%</span></div></td><td>${Number(item[7] || 0) >= 100 ? 'Complete' : 'In progress'}</td></tr>`).join('') || '<tr><td colspan="5">No work items added yet.</td></tr>';
  const costBody = document.querySelector('#itemsCost-page tbody');
  if (costBody) costBody.innerHTML = itemRows.map(({ project, item }) => `<tr><td>${escapeHtml(item[0])}</td><td>${escapeHtml(project.code)}</td><td>${escapeHtml(item[1])}</td><td>${escapeHtml(item[2])}</td><td>${formatInr(amountValue(item[3]))}</td><td>${formatInr(amountValue(item[4]))}</td><td>${formatInr(amountValue(item[5]))}</td><td>${formatInr(amountValue(item[6]))}</td></tr>`).join('') || '<tr><td colspan="8">No items or costs added yet.</td></tr>';
  const total = allProjects.reduce((sum, { project }) => sum + Number(amountValue(project.total)), 0);
  const paid = allProjects.reduce((sum, { project }) => sum + Number(amountValue(project.paid)), 0);
  const balance = allProjects.reduce((sum, { project }) => sum + Math.max(0, Number(amountValue(project.total)) - Number(amountValue(project.paid))), 0);
  const paymentStats = document.querySelectorAll('#payments-page .stats-grid strong');
  if (paymentStats.length >= 4) { paymentStats[0].textContent = formatInr(total); paymentStats[1].textContent = formatInr(paid); paymentStats[2].textContent = formatInr(balance); paymentStats[3].textContent = String(allProjects.filter(({ project }) => Number(amountValue(project.paid)) > 0).length); }
  const paymentBody = document.querySelector('#payments-page tbody');
  if (paymentBody) { const activityRows = paymentRecords.map(record => `<tr><td>${escapeHtml(record.reference)}</td><td>${escapeHtml(record.projectName)}</td><td>${escapeHtml(record.type)}</td><td>${escapeHtml(record.date)}</td><td>${formatInr(record.amount)}</td><td><span class="status ${record.type === 'Client receipt' ? 'completed-status' : 'progress-status'}">Recorded</span></td></tr>`); const balanceRows = allProjects.map(({ project }) => `<tr><td>${escapeHtml(project.code)}-BAL</td><td>${escapeHtml(project.name)}</td><td>Paid to date</td><td>Current</td><td>${formatInr(amountValue(project.paid))}</td><td><span class="status ${Number(amountValue(project.paid)) ? 'completed-status' : 'progress-status'}">${Number(amountValue(project.paid)) ? 'Recorded' : 'Pending'}</span></td></tr>`); paymentBody.innerHTML = [...activityRows, ...balanceRows].join('') || '<tr><td colspan="6">No payment records yet.</td></tr>'; }
  const reportKpis = document.querySelectorAll('#analysis-page .analysis-kpi');
  const progressAverage = allProjects.length ? Math.round(allProjects.reduce((sum, { project }) => sum + projectProgress(project), 0) / allProjects.length) : 0;
  if (reportKpis.length >= 4) { reportKpis[0].querySelector('strong').textContent = formatInr(total); reportKpis[0].querySelector('span').textContent = `Across ${allProjects.length} projects`; reportKpis[1].querySelector('strong').textContent = formatInr(paid); reportKpis[2].querySelector('strong').textContent = formatInr(balance); reportKpis[2].querySelector('span').textContent = `${total ? (balance / total * 100).toFixed(1) : '0.0'}% of total value`; reportKpis[3].querySelector('strong').textContent = `${progressAverage}%`; }
  const financeRows = document.querySelector('#analysis-page .finance-rows');
  if (financeRows) financeRows.innerHTML = allProjects.map(({ project }) => { const value = projectProgress(project); return `<div><span>${escapeHtml(project.name)}</span><div class="finance-track"><i style="width:${value}%"></i></div><b>${value}%</b></div>`; }).join('');
  const bars = document.querySelector('#analysis-page .bars');
  if (bars) bars.innerHTML = allProjects.map(({ project }) => { const value = projectProgress(project); return `<div class="bar-group"><div class="bar ${value >= 100 ? 'completed' : 'progress'}" style="height:${Math.max(4, value)}%"><b>${value}%</b></div><small>${escapeHtml(project.name)}</small></div>`; }).join('');
  const statusCounts = { 'In Progress': 0, 'On Hold': 0, Completed: 0 };
  allProjects.forEach(({ project }) => { const status = statusCounts[project.status] === undefined ? 'In Progress' : project.status; statusCounts[status] += 1; });
  const statusBreakdown = document.querySelectorAll('#analysis-page .status-breakdown b');
  ['In Progress', 'On Hold', 'Completed'].forEach((status, index) => { if (statusBreakdown[index]) statusBreakdown[index].innerHTML = `${statusCounts[status]} <small>${allProjects.length ? (statusCounts[status] / allProjects.length * 100).toFixed(1) : '0.0'}%</small>`; });
  const statusTotal = document.querySelector('#analysis-page .total-projects'); const statusDonut = document.querySelector('#analysis-page .status-donut');
  if (statusTotal) statusTotal.textContent = `${allProjects.length} total`;
  if (statusDonut) { statusDonut.querySelector('strong').textContent = String(allProjects.length); const p1 = allProjects.length ? statusCounts['In Progress'] / allProjects.length * 100 : 0; const p2 = allProjects.length ? p1 + statusCounts['On Hold'] / allProjects.length * 100 : 0; statusDonut.style.background = `conic-gradient(#18a849 0 ${p1}%,#f29a27 ${p1}% ${p2}%,#7652cf ${p2}% 100%)`; }
}
const itemPanelHeading = document.querySelector('#detail-page .item-panel .panel-heading');
const itemTableBody = document.querySelector('#detail-page .item-panel tbody');
if (itemPanelHeading && itemTableBody) {
  const itemSelect = document.createElement('select'); itemSelect.id = 'item-project-select'; itemSelect.className = 'project-select'; itemSelect.setAttribute('aria-label', 'Select project');
  Object.entries(projectCatalog).forEach(([key, project]) => { const option = document.createElement('option'); option.value = key; option.textContent = `${project.name} (${project.code})`; itemSelect.appendChild(option); });
  const title = itemPanelHeading.querySelector('h3'); const addButton = itemPanelHeading.querySelector('button'); const titleWrap = document.createElement('div'); titleWrap.className = 'item-heading-title'; titleWrap.append(title, itemSelect); itemPanelHeading.prepend(titleWrap);
  function renderProjectDashboard(key) { const project = projectCatalog[key]; itemSelect.value = key; itemTableBody.innerHTML = project.items.map((item, index) => `<tr><td>${index + 1}</td><td><strong>${item[0]}</strong></td><td>${item[1]}</td><td>${item[2]}</td><td>${item[3]}</td><td>${item[4]}</td><td>${item[5]}</td><td>${item[6]}</td><td><div class="progress-cell"><i style="width:${item[7]}%"></i><span>${item[7]}%</span></div></td><td>✎　<span class="trash">▥</span></td></tr>`).join(''); itemTableBody.querySelectorAll('tr').forEach(row => row.addEventListener('click', () => showPage('detail'))); const heading = document.querySelector('#detail-page h2 span'); if (heading) heading.textContent = `– ${project.name} (${project.code})`; const crumb = document.querySelector('#detail-page .detail-title-row p'); if (crumb) crumb.textContent = `Projects　›　${project.name}`; }
  itemSelect.addEventListener('change', () => { renderProjectDashboard(itemSelect.value); showPage('detail'); }); renderProjectDashboard('agl');
}
function syncDashboardData(key) { const project = projectCatalog[key]; if (!project) return; const stats = document.querySelectorAll('#detail-page .detail-stats .stat-card strong'); if (stats.length >= 4) { stats[0].textContent = `₹ ${project.total}`; stats[1].textContent = `₹ ${project.paid}`; stats[2].textContent = `₹ ${project.balance}`; stats[3].textContent = `${project.progress}%`; } const details = document.querySelectorAll('#detail-page .overview-body dd'); if (details.length >= 7) { [project.name, project.code, project.location, project.client, project.start, project.end].forEach((value, index) => { details[index].textContent = value; }); details[6].innerHTML = `<span class="status ${project.status === 'Completed' ? 'completed-status' : 'progress-status'}">${project.status}</span>`; } const donut = document.querySelector('#detail-page .donut'); if (donut) { donut.style.background = `conic-gradient(#18a849 0 ${project.progress}%,#d9e0e9 ${project.progress}% 100%)`; donut.querySelector('strong').textContent = `${project.progress}%`; } const overallBar = document.querySelector('#detail-page .overall .wide-progress i'); if (overallBar) { overallBar.style.width = `${project.progress}%`; overallBar.style.background = `linear-gradient(90deg,var(--green) ${project.progress}%,#cdd7e4 0)`; } const legend = document.querySelectorAll('#detail-page .legend li b'); if (legend.length >= 3) { legend[0].textContent = `₹ ${project.paid}`; legend[1].textContent = `₹ ${project.balance}`; legend[2].textContent = `₹ ${project.total}`; } }
const dashboardProjectPicker = document.querySelector('#item-project-select');
if (dashboardProjectPicker) { dashboardProjectPicker.addEventListener('change', () => syncDashboardData(dashboardProjectPicker.value)); syncDashboardData(dashboardProjectPicker.value); }
const addItemForm = document.querySelector('#add-item-form');
const itemQty = addItemForm.querySelector('[name="itemQuantity"]');
const itemRate = addItemForm.querySelector('[name="itemRate"]');
const itemPaid = addItemForm.querySelector('[name="itemPaid"]');
const itemProgress = document.querySelector('#item-progress');
function updateItemCalculation() { const total = Number(itemQty.value || 0) * Number(itemRate.value || 0); document.querySelector('#item-total-preview').textContent = formatInr(total); document.querySelector('#item-balance-preview').textContent = formatInr(Math.max(0, total - Number(itemPaid.value || 0))); document.querySelector('#item-progress-value').textContent = `${itemProgress.value}%`; }
function syncAddItemForm(key) { const project = projectCatalog[key]; if (!project) return; selectedProjectKey = key; document.querySelector('#add-item-project-name').textContent = `${project.name} (${project.code})`; document.querySelector('#add-item-project-code').textContent = project.code; document.querySelector('#add-item-project-location').textContent = project.location; addItemForm.reset(); itemProgress.value = 0; updateItemCalculation(); }
[itemQty, itemRate, itemPaid, itemProgress].forEach(field => field.addEventListener('input', updateItemCalculation));
addItemForm.addEventListener('submit', event => { event.preventDefault(); const project = projectCatalog[selectedProjectKey]; const total = Number(itemQty.value || 0) * Number(itemRate.value || 0); const paidNow = Number(itemPaid.value || 0); project.items.push([addItemForm.querySelector('[name="itemDescription"]').value, addItemForm.querySelector('[name="itemUnit"]').value, Number(itemQty.value || 0).toLocaleString('en-IN'), Number(itemRate.value || 0).toLocaleString('en-IN'), total.toLocaleString('en-IN'), paidNow.toLocaleString('en-IN'), Math.max(0, total - paidNow).toLocaleString('en-IN'), Number(itemProgress.value || 0)]); updateProjectPayment(project, paidNow); updateProjectProgressFromItems(project); const picker = document.querySelector('#item-project-select'); if (picker) { picker.value = selectedProjectKey; picker.dispatchEvent(new Event('change')); } renderAggregatePages(); alert('Item added successfully.'); showPage('detail'); });
let editingItemIndex = null;
const globalItemTableBody = document.querySelector('#detail-page .item-panel tbody');
function decorateItemActions() { if (!globalItemTableBody) return; globalItemTableBody.querySelectorAll('tr').forEach((row, index) => { row.lastElementChild.innerHTML = `<button type="button" class="item-action item-edit" data-item-index="${index}" title="Edit item">✎</button><button type="button" class="item-action item-delete" data-item-index="${index}" title="Delete item">▥</button>`; }); }
function openItemEdit(index) { const project = projectCatalog[selectedProjectKey]; const item = project?.items[index]; if (!item) return; editingItemIndex = index; syncAddItemForm(selectedProjectKey); addItemForm.querySelector('[name="itemDescription"]').value = item[0]; addItemForm.querySelector('[name="itemUnit"]').value = item[1]; itemQty.value = String(item[2]).replace(/,/g, ''); itemRate.value = String(item[3]).replace(/,/g, ''); itemPaid.value = String(item[5]).replace(/,/g, ''); itemProgress.value = item[7]; document.querySelector('#add-item-page h2').textContent = 'Edit Item'; document.querySelector('#add-item-form [type="submit"]').textContent = '✓ Update Item'; updateItemCalculation(); showPage('addItem'); }
globalItemTableBody.addEventListener('click', event => { const button = event.target.closest('.item-action'); if (!button) return; event.stopPropagation(); const index = Number(button.dataset.itemIndex); if (button.classList.contains('item-edit')) openItemEdit(index); else if (button.classList.contains('item-delete')) { const project = projectCatalog[selectedProjectKey]; if (project && confirm(`Delete ${project.items[index][0]}?`)) { const removed = project.items.splice(index, 1)[0]; updateProjectPayment(project, -Number(amountValue(removed[5]))); updateProjectProgressFromItems(project); const picker = document.querySelector('#item-project-select'); if (picker) { picker.value = selectedProjectKey; picker.dispatchEvent(new Event('change')); } renderAggregatePages(); showPage('detail'); } } }, true);
dashboardProjectPicker?.addEventListener('change', decorateItemActions); decorateItemActions();
addItemForm.addEventListener('submit', event => { if (editingItemIndex === null) return; event.preventDefault(); event.stopImmediatePropagation(); const project = projectCatalog[selectedProjectKey]; const oldItem = project.items[editingItemIndex]; const total = Number(itemQty.value || 0) * Number(itemRate.value || 0); const paidNow = Number(itemPaid.value || 0); project.items[editingItemIndex] = [addItemForm.querySelector('[name="itemDescription"]').value, addItemForm.querySelector('[name="itemUnit"]').value, Number(itemQty.value || 0).toLocaleString('en-IN'), Number(itemRate.value || 0).toLocaleString('en-IN'), total.toLocaleString('en-IN'), paidNow.toLocaleString('en-IN'), Math.max(0, total - paidNow).toLocaleString('en-IN'), Number(itemProgress.value || 0)]; updateProjectPayment(project, paidNow - Number(amountValue(oldItem[5]))); updateProjectProgressFromItems(project); editingItemIndex = null; document.querySelector('#add-item-page h2').textContent = 'Add Item'; document.querySelector('#add-item-form [type="submit"]').textContent = '✓ Save Item'; const picker = document.querySelector('#item-project-select'); if (picker) { picker.value = selectedProjectKey; picker.dispatchEvent(new Event('change')); } renderAggregatePages(); alert('Item updated successfully.'); showPage('detail'); }, true);
const inviteUserForm = document.querySelector('#invite-user-form');
const usersTableBody = document.querySelector('#users-table tbody');
let invitedUsers = [];
try { invitedUsers = JSON.parse(localStorage.getItem('jcc-invited-users') || '[]'); if (!Array.isArray(invitedUsers)) invitedUsers = []; } catch (error) { invitedUsers = []; }
function appendInvitedUser(user) { const row = document.createElement('tr'); [user.name, user.email, user.role, user.project, 'Just now', 'Invited'].forEach(value => { const cell = document.createElement('td'); cell.textContent = value; row.appendChild(cell); }); usersTableBody.appendChild(row); }
invitedUsers.forEach(appendInvitedUser);
inviteUserForm.addEventListener('submit', event => { event.preventDefault(); const name = inviteUserForm.elements.inviteName.value.trim(); const email = inviteUserForm.elements.inviteEmail.value.trim(); const role = inviteUserForm.elements.inviteRole.value; const projectField = inviteUserForm.elements.inviteProject; const project = projectField.value === 'All projects' ? 'All projects' : projectField.selectedOptions[0].textContent.replace(/\s*\([^)]*\)$/, ''); const duplicate = [...usersTableBody.rows].some(row => row.cells[1].textContent.toLowerCase() === email.toLowerCase()); if (duplicate) { alert('This email already exists in Users & Roles.'); return; } const user = { name, email, role, project, permissions: { progress: inviteUserForm.elements.canEditProgress.checked, costs: inviteUserForm.elements.canManageCosts.checked, approvals: inviteUserForm.elements.canApprove.checked }, createdAt: new Date().toISOString() }; invitedUsers.push(user); try { localStorage.setItem('jcc-invited-users', JSON.stringify(invitedUsers)); } catch (error) { console.warn('Invitation could not be saved in this browser.', error); } appendInvitedUser(user); inviteUserForm.reset(); inviteUserForm.elements.canEditProgress.checked = true; alert('Invitation created and added to Users & Roles.'); showPage('users'); });
const defaultMaterials = [
  { id: 'agl-cable', name: 'AGL Cable (XLPE)', project: 'JCC-AGL-001', unit: 'm', required: 10000, received: 7500, expected: '08 Jan 2027' },
  { id: 'agl-lights', name: 'AGL Lights', project: 'JCC-AGL-001', unit: 'nos.', required: 500, received: 350, expected: '04 Jan 2027' },
  { id: 'tower-steel', name: 'Tower steel sections', project: 'JCC-TEL-002', unit: 'sets', required: 12, received: 12, expected: 'Complete' }
];
let materialRecords = defaultMaterials;
try { const savedMaterials = JSON.parse(localStorage.getItem('jcc-material-records') || 'null'); if (Array.isArray(savedMaterials)) materialRecords = savedMaterials; } catch (error) { console.warn('Saved material data could not be loaded.', error); }
const materialTableBody = document.querySelector('#material-table-body');
const deliveryForm = document.querySelector('#delivery-form');
const deliveryMaterialSelect = document.querySelector('#delivery-material');
function materialStatus(material) { if (Number(material.received) >= Number(material.required)) return 'Received'; return Number(material.received) > 0 ? 'Part received' : 'Not received'; }
function renderMaterials() {
  try { localStorage.setItem('jcc-material-records', JSON.stringify(materialRecords)); } catch (error) { console.warn('Material data could not be saved in this browser.', error); }
  materialTableBody.innerHTML = materialRecords.map(material => { const pending = Math.max(0, Number(material.required) - Number(material.received)); const status = materialStatus(material); return `<tr><td>${escapeHtml(material.name)}</td><td>${escapeHtml(material.project)}</td><td>${Number(material.required).toLocaleString('en-IN')} ${escapeHtml(material.unit)}</td><td>${Number(material.received).toLocaleString('en-IN')} ${escapeHtml(material.unit)}</td><td>${pending.toLocaleString('en-IN')} ${escapeHtml(material.unit)}</td><td>${escapeHtml(material.expected || '—')}</td><td><span class="status ${status === 'Received' ? 'completed-status' : 'progress-status'}">${status}</span></td></tr>`; }).join('');
  const stats = document.querySelectorAll('#materials-page .stats-grid strong');
  const fullyReceived = materialRecords.filter(material => Number(material.received) >= Number(material.required)).length;
  const pendingCount = materialRecords.filter(material => Number(material.received) < Number(material.required)).length;
  const lowStock = materialRecords.filter(material => Number(material.required) > 0 && Number(material.received) / Number(material.required) < 0.25).length;
  if (stats.length >= 4) { stats[0].textContent = String(materialRecords.length); stats[1].textContent = String(fullyReceived); stats[2].textContent = String(pendingCount); stats[3].textContent = String(lowStock); }
  const currentId = deliveryMaterialSelect.value;
  deliveryMaterialSelect.innerHTML = materialRecords.map(material => `<option value="${escapeHtml(material.id)}">${escapeHtml(material.name)} · ${escapeHtml(material.project)}</option>`).join('');
  if (materialRecords.some(material => material.id === currentId)) deliveryMaterialSelect.value = currentId;
  updateDeliveryDetails();
}
function updateDeliveryDetails() { const material = materialRecords.find(entry => entry.id === deliveryMaterialSelect.value) || materialRecords[0]; if (!material) return; const remaining = Math.max(0, Number(material.required) - Number(material.received)); document.querySelector('#delivery-project').value = material.project; document.querySelector('#delivery-remaining').value = `${remaining.toLocaleString('en-IN')} ${material.unit}`; document.querySelector('#delivery-quantity').max = String(remaining); document.querySelector('#delivery-unit').textContent = material.unit; document.querySelector('#delivery-status').textContent = materialStatus(material); }
function prepareDeliveryForm() { deliveryForm.reset(); deliveryForm.elements.deliveryDate.value = new Date().toISOString().slice(0, 10); renderMaterials(); updateDeliveryDetails(); }
deliveryMaterialSelect.addEventListener('change', updateDeliveryDetails);
deliveryForm.addEventListener('submit', event => { event.preventDefault(); const material = materialRecords.find(entry => entry.id === deliveryMaterialSelect.value); const quantity = Number(deliveryForm.elements.deliveryQuantity.value); const remaining = material ? Math.max(0, Number(material.required) - Number(material.received)) : 0; if (!material || quantity <= 0 || quantity > remaining) { alert(`Enter a quantity from 0.01 to ${remaining} ${material?.unit || ''}.`); return; } material.received = Number(material.received) + quantity; if (material.received >= material.required) material.expected = 'Complete'; material.lastDeliveryDate = deliveryForm.elements.deliveryDate.value; material.lastDeliveryNote = deliveryForm.elements.deliveryNote.value.trim(); renderMaterials(); deliveryForm.reset(); alert('Delivery recorded. Material quantities and status have been updated.'); showPage('materials'); });
renderMaterials();
const paymentForm = document.querySelector('#payment-form');
const paymentProjectSelect = document.querySelector('#payment-project');
let paymentRecords = [];
try { const savedPayments = JSON.parse(localStorage.getItem('jcc-payment-records') || '[]'); if (Array.isArray(savedPayments)) paymentRecords = savedPayments; } catch (error) { paymentRecords = []; }
function preparePaymentForm() { paymentForm.reset(); paymentProjectSelect.innerHTML = Object.entries(projectCatalog).map(([key, project]) => `<option value="${escapeHtml(key)}">${escapeHtml(project.name)} (${escapeHtml(project.code)})</option>`).join(''); paymentForm.elements.paymentDate.value = new Date().toISOString().slice(0, 10); updatePaymentFormSummary(); }
function updatePaymentFormSummary() { const project = projectCatalog[paymentProjectSelect.value] || Object.values(projectCatalog)[0]; if (!project) return; const outstanding = Math.max(0, Number(amountValue(project.total)) - Number(amountValue(project.paid))); document.querySelector('#payment-project-name').textContent = `${project.name} (${project.code})`; document.querySelector('#payment-project-balance').textContent = formatInr(outstanding); const amount = paymentForm.elements.paymentAmount; if (paymentForm.elements.paymentType.value === 'Client receipt') amount.max = String(outstanding); else amount.removeAttribute('max'); }
paymentProjectSelect.addEventListener('change', updatePaymentFormSummary);
paymentForm.elements.paymentType.addEventListener('change', updatePaymentFormSummary);
paymentForm.addEventListener('submit', event => { event.preventDefault(); const project = projectCatalog[paymentProjectSelect.value]; const type = paymentForm.elements.paymentType.value; const amount = Number(paymentForm.elements.paymentAmount.value); const outstanding = Math.max(0, Number(amountValue(project.total)) - Number(amountValue(project.paid))); if (!project || amount <= 0 || (type === 'Client receipt' && amount > outstanding)) { alert(`Enter a valid amount. Current client balance is ${formatInr(outstanding)}.`); return; } const date = paymentForm.elements.paymentDate.value; const reference = paymentForm.elements.paymentReference.value.trim() || `PAY-${date.slice(0, 4)}-${String(Date.now()).slice(-5)}`; const record = { reference, projectKey: paymentProjectSelect.value, projectName: project.name, type, amount, date, method: paymentForm.elements.paymentMethod.value, notes: paymentForm.elements.paymentNotes.value.trim() }; paymentRecords.unshift(record); if (type === 'Client receipt') updateProjectPayment(project, amount); try { localStorage.setItem('jcc-payment-records', JSON.stringify(paymentRecords)); } catch (error) { console.warn('Payment record could not be saved in this browser.', error); } renderAggregatePages(); paymentForm.reset(); alert('Payment recorded successfully.'); showPage('payments'); });
renderAggregatePages();
