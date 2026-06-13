/**
 * Renders official accommodation tables from KTB Tourism Information Office data
 */

function renderAccommodationTable(containerId, rows) {
  const container = document.getElementById(containerId);
  if (!container || !rows?.length) return;

  const labels = {
    en: { no: 'No', name: 'Facility', type: 'Type', district: 'District', phone: 'Phone' },
    tr: { no: 'No', name: 'Tesis Adı', type: 'Tesis Türü', district: 'Tesis İlçesi', phone: 'Telefon' }
  };
  const lang = document.documentElement.lang === 'tr' ? 'tr' : 'en';
  const t = labels[lang];

  const body = rows.map(row => `
    <tr>
      <td>${row.no}</td>
      <td>${row.name}</td>
      <td>${row.type}</td>
      <td>${row.district}</td>
      <td>${row.phone ? `<a href="tel:${row.phone.replace(/[^\d+]/g, '')}">${row.phone}</a>` : '—'}</td>
    </tr>`).join('');

  container.innerHTML = `
    <table class="data-table data-table--compact">
      <thead>
        <tr>
          <th>${t.no}</th>
          <th>${t.name}</th>
          <th>${t.type}</th>
          <th>${t.district}</th>
          <th>${t.phone}</th>
        </tr>
      </thead>
      <tbody>${body}</tbody>
    </table>`;
}

function initAccommodation() {
  if (typeof accommodationData === 'undefined') return;
  renderAccommodationTable('accom-licensed', accommodationData.licensed);
  renderAccommodationTable('accom-simple', accommodationData.simple);
  renderAccommodationTable('accom-public', accommodationData.public);
}

document.addEventListener('DOMContentLoaded', initAccommodation);
