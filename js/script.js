// js/script.js
// Site interactions only. Small and defensive.
//
// Each language is a real static page. This file performs no text swapping:
// it only handles the mobile navigation panel and prepares a WhatsApp message
// from the contact form after validating the fields in the page.

(function () {
  'use strict';

  var hamburger = document.querySelector('.hamburger');
  var navLinks = document.querySelector('.nav-links');

  function closeNav() {
    if (!navLinks || !hamburger) return;
    navLinks.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      var open = navLinks.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navLinks.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });

    document.addEventListener('click', function (e) {
      if (!navLinks.classList.contains('active')) return;
      if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) closeNav();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        closeNav();
        hamburger.focus();
      }
    });
  }

  var form = document.querySelector('.contact-form');
  if (form) {
    var feedback = form.querySelector('.form-feedback');
    var fallbackHtml = feedback ? feedback.innerHTML : '';
    var nameField = form.querySelector('#cf-name');
    var phoneField = form.querySelector('#cf-phone');
    var topicField = form.querySelector('#cf-topic');
    var messageField = form.querySelector('#cf-msg');

    var fieldMessage = function (field, key) {
      return form.getAttribute('data-msg-' + key) || 'Please check this field.';
    };

    var clearField = function (field) {
      if (field) field.removeAttribute('aria-invalid');
    };

    var showError = function (field, message) {
      field.setAttribute('aria-invalid', 'true');
      field.focus();
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = message;
      }
    };

    [nameField, phoneField, topicField, messageField].forEach(function (field) {
      if (!field) return;
      field.addEventListener('input', function () { clearField(field); });
      field.addEventListener('change', function () { clearField(field); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!nameField || !phoneField || !topicField || !messageField) return;

      [nameField, phoneField, topicField, messageField].forEach(clearField);

      var name = nameField.value.trim();
      var phone = phoneField.value.replace(/[\s\-().]/g, '');
      var topic = topicField.value.trim();
      var message = messageField.value.trim();

      if (name.length < 2) {
        showError(nameField, fieldMessage(nameField, 'name'));
        return;
      }
      if (!/^\+?[0-9]{10,15}$/.test(phone)) {
        showError(phoneField, fieldMessage(phoneField, 'phone'));
        return;
      }
      if (!topic) {
        showError(topicField, fieldMessage(topicField, 'topic'));
        return;
      }
      if (message.length < 5) {
        showError(messageField, fieldMessage(messageField, 'message'));
        return;
      }

      var text = 'Name: ' + name + '\nPhone: ' + phone + '\nTopic: ' + topic + '\n\n' + message;
      var url = 'https://wa.me/919706801250?text=' + encodeURIComponent(text);
      var win = window.open(url, '_blank');
      if (win) {
        try { win.opener = null; } catch (err) { /* cross-origin window */ }
        if (feedback) {
          feedback.innerHTML = fallbackHtml;
          feedback.hidden = true;
        }
      } else if (feedback) {
        feedback.innerHTML = fallbackHtml;
        feedback.hidden = false;
      }
    });
  }
})();
