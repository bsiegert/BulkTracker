$(document).ready(function() {
  $('#pkgresults').submit(function() {
    var pkg = encodeURIComponent($('select#results-pkg').val()).replace(/%2F/gi, "/");
    $(location).attr('href', `${bt.basePath}${pkg}`);
    return false;
  });

  var $pkg = $('#results-pkg');
  $pkg.removeAttr('data-select2-id tabindex aria-hidden')
      .removeClass('select2-hidden-accessible');
  $pkg.next('.select2-container').remove();

  $pkg.select2({
    theme: 'bootstrap',
    tags: true,
    ajax: {
      url: bt.basePath+'json/autocomplete/',
      dataType: 'json'
    },
    insertTag: function(data, tag) {
      // Insert the user-typed tag at the end instead of the beginning
      data.push(tag);
    }
  });

  var select2 = $pkg.data('select2');
  if (select2 && select2.$container) {
    select2.$container[0].addEventListener('keydown', function(e) {
      if ((e.key === 'Enter' || e.which === 13) && !e.isComposing &&
          !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey &&
          !select2.isOpen() && $pkg.val()) {
        e.preventDefault();
        e.stopPropagation();
        $('#pkgresults').trigger('submit');
      }
    }, true);
  }

  setTimeout(function() {
    $pkg.select2('open');
    var searchField = document.querySelector('.select2-container--open .select2-search__field');
    if (searchField) {
      searchField.focus();
    }
  }, 500);
});
