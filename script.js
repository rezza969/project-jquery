// Ambil elemen-elemen yang dibutuhkan
let myTodo = $("#to_do");
let done = $("#done");
let validasiInput = $("#validasi");
let checkbox = $("#checkbox");
let data = [];

// Render ulang list
function renderList() {
    // To Do
    $('#todo').html(
        data
            .map((d, i) => 
                !d.status
                    ? `<li>
                        <span class="item-text">${d.task_List}</span>
                        <button class="editBtn" data-i="${i}">Edit</button>
                        <button class="doneBtn" data-i="${i}">Selesai</button>
                        <button class="removeBtn" data-i="${i}">Hapus</button>
                    </li>`
                    : ''
            ).join('')
    );
    // Done
    $('#done').html(
        data
            .map((d, i) => 
                d.status
                    ? `<li>
                        <span class="item-text">${d.task_List}</span>
                        <button class="editBtn" data-i="${i}">Edit</button>
                        <button class="undoBtn" data-i="${i}">Kembalikan</button>
                        <button class="removeBtn" data-i="${i}">Hapus</button>
                    </li>`
                    : ''
            ).join('')
    );
}

// Event klik tombol submit
$("#submit").on("click", function () {
    if (myTodo.val() === "") {
        validasiInput.html("Field tidak boleh kosong");
        return;
    }
    validasiInput.html("");
    // Tambahkan data baru ke array
    data.push({
        task_List: myTodo.val(),
        status: checkbox.is(":checked")
    });

    myTodo.val('');
    checkbox.prop('checked', false);
    renderList();
    console.log(`FORM MY TODO ${JSON.stringify(data)}`);
});

// Hapus item
$('#todo, #done').on('click', '.removeBtn', function() {
    const i = $(this).data('i');
    data.splice(i, 1);
    renderList();
});

// Edit item
$('#todo, #done').on('click', '.editBtn', function() {
    const i = $(this).data('i');
    const $li = $(this).parent();
    const $span = $li.find('.item-text');
    const currentText = $span.text();
    const $input = $(`<input type="text" class="edit-input" value="${currentText}">`);
    $span.replaceWith($input);
    $(this).text('Simpan').removeClass('editBtn').addClass('saveBtn');
});

// Simpan edit
$('#todo, #done').on('click', '.saveBtn', function() {
    const i = $(this).data('i');
    const $li = $(this).parent();
    const $input = $li.find('.edit-input');
    const newText = $input.val();
    data[i].task_List = newText;
    renderList();
});

// Tandai selesai
$('#todo').on('click', '.doneBtn', function() {
    const i = $(this).data('i');
    data[i].status = true;
    renderList();
});

// Kembalikan ke To Do
$('#done').on('click', '.undoBtn', function() {
    const i = $(this).data('i');
    data[i].status = false;
    renderList();
});

$(document).ready(function () {
  function updateEmptyState() {
    $('#empty_todo').toggle($('#to_do li').length === 0);
    $('#empty_done').toggle($('#Done li').length === 0);
  }

  // Tambah To Do
  $('#submit').click(function () {
    const todoText = $('#myTodo').val().trim();
    const isDone = $('#flexCheckDefault').is(':checked');
    $('#validasi_input').text('');

    if (todoText === '') {
      $('#validasi_input').text('Tugas tidak boleh kosong!');
      return;
    }

    const todoItem = $(`
      <li class="todo-item">
        <span>${todoText}</span>
        <div class="todo-actions">
          <button class="btn btn-success btn-sm btn-done" title="Selesai">&#10003;</button>
          <button class="btn btn-danger btn-sm btn-delete" title="Hapus">&#128465;</button>
        </div>
      </li>
    `);

    if (isDone) {
      $('#Done').append(todoItem);
    } else {
      $('#to_do').append(todoItem);
    }

    $('#exampleModal').modal('hide');
    $('#myTodo').val('');
    $('#flexCheckDefault').prop('checked', false);
    updateEmptyState();
  });

  // Hapus To Do
  $(document).on('click', '.btn-delete', function () {
    $(this).closest('li').remove();
    updateEmptyState();
  });

  // Tandai sebagai selesai
  $(document).on('click', '.btn-done', function () {
    const item = $(this).closest('li');
    item.find('.btn-done').remove(); // Hilangkan tombol selesai
    $('#Done').append(item);
    updateEmptyState();
  });

  // Inisialisasi state kosong
  updateEmptyState();
});