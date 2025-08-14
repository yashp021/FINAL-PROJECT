(() => {
  const $ = (sel) => document.querySelector(sel);
  const pageEl = $('#page');
  const perPageEl = $('#perPage');
  const boroughEl = $('#borough');
  const tbody = $('#resultsTable tbody');
  const status = $('#status');
  const spinner = $('#spinner');
  const loadBtn = $('#loadBtn');
  const clearBtn = $('#clearBtn');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');

  let page = 1;
  let perPage = 5;
  let borough = '';

  const buildUrl = () => {
    const params = new URLSearchParams({ page, perPage });
    if (borough.trim()) params.set('borough', borough.trim());
    return `/api/restaurants?${params.toString()}`;
  };

  async function load() {
    spinner.style.display = 'inline-block';
    status.textContent = 'Loading...';
    tbody.innerHTML = '';
    try {
      const res = await fetch(buildUrl());
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error('Unexpected response');
      status.textContent = `Loaded ${data.length} result(s). Page ${page}, Per Page ${perPage}${borough ? `, Borough: ${borough}` : ''}`;
      tbody.innerHTML = data.map(r => `
        <tr>
          <td class="fw-semibold">${r.name || ''}</td>
          <td><span class="badge pill">${r.borough || ''}</span></td>
          <td><span class="tag">${r.cuisine || ''}</span></td>
          <td><code>${r.restaurant_id || ''}</code></td>
        </tr>
      `).join('');
    } catch (e) {
      status.textContent = 'Failed to load results.';
      console.error(e);
    } finally {
      spinner.style.display = 'none';
    }
  }

  loadBtn.addEventListener('click', (e) => {
    e.preventDefault();
    page = Math.max(1, parseInt(pageEl.value || '1', 10));
    perPage = Math.max(1, Math.min(100, parseInt(perPageEl.value || '5', 10)));
    borough = boroughEl.value || '';
    load();
  });

  clearBtn.addEventListener('click', () => {
    boroughEl.value = '';
    borough = '';
    page = 1;
    pageEl.value = String(page);
    load();
  });

  prevBtn.addEventListener('click', () => {
    page = Math.max(1, page - 1);
    pageEl.value = String(page);
    load();
  });

  nextBtn.addEventListener('click', () => {
    page = page + 1;
    pageEl.value = String(page);
    load();
  });

  // initial load
  load();
})();

















// (() => {
//   const $ = (sel) => document.querySelector(sel);
//   const pageEl = $('#page');
//   const perPageEl = $('#perPage');
//   const boroughEl = $('#borough');
//   const tbody = $('#resultsTable tbody');
//   const status = $('#status');
//   const loadBtn = $('#loadBtn');
//   const clearBtn = $('#clearBtn');
//   const prevBtn = $('#prevBtn');
//   const nextBtn = $('#nextBtn');

//   let page = 1;
//   let perPage = 5;
//   let borough = '';

//   const buildUrl = () => {
//     const params = new URLSearchParams({ page, perPage });
//     if (borough.trim()) params.set('borough', borough.trim());
//     return `/api/restaurants?${params.toString()}`;
//   };

//   async function load() {
//     status.textContent = 'Loading...';
//     tbody.innerHTML = '';
//     try {
//       const res = await fetch(buildUrl());
//       const data = await res.json();
//       if (!Array.isArray(data)) throw new Error('Unexpected response');
//       status.textContent = `Loaded ${data.length} result(s). Page ${page}, Per Page ${perPage}${borough ? `, Borough: ${borough}` : ''}`;
//       tbody.innerHTML = data.map(r => `
//         <tr>
//           <td>${r.name || ''}</td>
//           <td>${r.borough || ''}</td>
//           <td>${r.cuisine || ''}</td>
//           <td><code>${r.restaurant_id || ''}</code></td>
//         </tr>
//       `).join('');
//     } catch (e) {
//       status.textContent = 'Failed to load results.';
//       console.error(e);
//     }
//   }

//   loadBtn.addEventListener('click', (e) => {
//     e.preventDefault();
//     page = Math.max(1, parseInt(pageEl.value || '1', 10));
//     perPage = Math.max(1, Math.min(100, parseInt(perPageEl.value || '5', 10)));
//     borough = boroughEl.value || '';
//     load();
//   });

//   clearBtn.addEventListener('click', () => {
//     boroughEl.value = '';
//     borough = '';
//     page = 1;
//     pageEl.value = String(page);
//     load();
//   });

//   prevBtn.addEventListener('click', () => {
//     page = Math.max(1, page - 1);
//     pageEl.value = String(page);
//     load();
//   });

//   nextBtn.addEventListener('click', () => {
//     page = page + 1;
//     pageEl.value = String(page);
//     load();
//   });

//   // initial load
//   load();
// })();
