let students = [];
let selectedStudent = null;

const countryCityMap = {
  'Canada': ['Toronto','Vancouver','Montreal'],
  'United Kingdom': ['London','Manchester','Birmingham'],
  'Germany': ['Berlin','Munich','Hamburg'],
  'Australia': ['Sydney','Melbourne','Brisbane']
};

$(document).ready(function () {
  $('#loadDataBtn').on('click', loadData);

  $('#countryDropdown').on('change', function () {
    const country = $(this).val();
    displayStudents(country ? students.filter(s => s.country === country) : students);
  });

  $('#studentCountry').on('change', function () {
    loadCities($(this).val());
  });

  $('#updateForm').on('submit', function (e) {
    e.preventDefault();
    applyUpdate();
  });
});

function loadData() {
    $.ajax({
        url: "students.json",      // local JSON file
        method: "GET",
        dataType: "json"
    })
    .done(function(data) {
        students = data.students || [];
        finalizeLoad();
        alert("Data loaded successfully from local students.json.");
    })
    .fail(function() {
        $('#studentTableContainer').html('<p class="text-danger">Failed to load student data.</p>');
    });
}


function finalizeLoad() {
  loadCountries();
  displayStudents(students);
  updateStatistics();
}

function loadCountries() {
  const countries = [...new Set(students.map(s => s.country))];
  $('#countryDropdown').html('<option value="">-- Select Country --</option>');
  $('#studentCountry').html('<option value="">-- Select Country --</option>');
  countries.forEach(c => {
    $('#countryDropdown').append(`<option value="${c}">${c}</option>`);
    $('#studentCountry').append(`<option value="${c}">${c}</option>`);
  });
}

function displayStudents(list) {
  if (!list.length) {
    $('#studentTableContainer').html('<p class="text-muted">No students found</p>');
    return;
  }

  let html = `
    <table class="table table-striped table-hover">
      <thead>
        <tr>
          <th>Name</th>
          <th>Gender</th>
          <th>City</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
  `;

  list.forEach(s => {
    html += `
      <tr data-name="${s.name}">
        <td>${s.name}</td>
        <td>${s.gender}</td>
        <td>${s.city}</td>
        <td class="action-links">
          <a class="text-primary update-link" data-name="${s.name}">Update</a> |
          <a class="text-danger delete-link" data-name="${s.name}">Delete</a>
        </td>
      </tr>
    `;
  });

  html += '</tbody></table>';
  $('#studentTableContainer').html(html);

  $('.update-link').on('click', function () { loadForUpdate($(this).data('name')); });
  $('.delete-link').on('click', function () { deleteStudent($(this).data('name')); });
}

function loadForUpdate(name) {
  const s = students.find(x => x.name === name);
  if (!s) return;

  selectedStudent = s;
  $('#studentName').val(s.name);
  $(`input[name="gender"][value="${s.gender}"]`).prop('checked', true);
  $('#studentCountry').val(s.country);
  loadCities(s.country);
  $('#studentCity').val(s.city);
  $('#formMessage').text(`Editing: ${s.name}`);
}

function loadCities(country) {
  const cities = countryCityMap[country] || [];
  $('#studentCity').html('<option value="">-- Select City --</option>');
  cities.forEach(c => $('#studentCity').append(`<option value="${c}">${c}</option>`));
}

function applyUpdate() {
  if (!selectedStudent) { alert('Choose a student first'); return; }

  const updated = {
    name: $('#studentName').val(),
    gender: $('input[name="gender"]:checked').val(),
    country: $('#studentCountry').val(),
    city: $('#studentCity').val()
  };

  const idx = students.findIndex(s => s.name === selectedStudent.name);
  if (idx !== -1) students[idx] = updated;

  const filter = $('#countryDropdown').val();
  displayStudents(filter ? students.filter(s => s.country === filter) : students);
  updateStatistics();

  $('#formMessage').text('Student updated successfully!');
  setTimeout(() => $('#formMessage').text('Select a student to update'), 3000);

  selectedStudent = null;
}

function deleteStudent(name) {
  if (!confirm(`Are you sure you want to delete ${name}?`)) return;

  students = students.filter(s => s.name !== name);

  const filter = $('#countryDropdown').val();
  displayStudents(filter ? students.filter(s => s.country === filter) : students);
  updateStatistics();
  loadCountries();

  if ($('#studentName').val() === name) {
    $('#updateForm')[0].reset();
    $('#formMessage').text('Select a student to update');
  }
}

function updateStatistics() {
  const total = students.length;
  const male = students.filter(s => s.gender === 'Male').length;
  const female = students.filter(s => s.gender === 'Female').length;
  const countries = [...new Set(students.map(s => s.country))].length;

  $('#statsContainer').html(`
    <ul class="list-group">
      <li class="list-group-item d-flex justify-content-between">
        Total Students <span class="badge bg-primary">${total}</span>
      </li>
      <li class="list-group-item d-flex justify-content-between">
        Male <span class="badge bg-info">${male}</span>
      </li>
      <li class="list-group-item d-flex justify-content-between">
        Female <span class="badge bg-warning">${female}</span>
      </li>
      <li class="list-group-item d-flex justify-content-between">
        Countries <span class="badge bg-success">${countries}</span>
      </li>
    </ul>
  `);
}

