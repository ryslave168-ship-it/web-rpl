// Initialize AOS (Animate On Scroll)
AOS.init({ 
  duration: 800, 
  once: true,
  offset: 100,
  easing: 'ease-out-cubic'
});

// DOM Elements
const darkToggle = document.getElementById('dark-toggle');
const body = document.body;
const contactForm = document.getElementById('contactForm');
const whatsappWidget = document.getElementById('whatsappWidget');
const whatsappHeader = document.getElementById('whatsappHeader');
const whatsappContent = document.getElementById('whatsappContent');
const whatsappButton = document.getElementById('whatsappButton');
const commentsContainer = document.getElementById('commentsContainer');
const storageCount = document.getElementById('storageCount');
const storageProgress = document.getElementById('storageProgress');

// Dark Mode Functionality
function initDarkMode() {
  // Check saved preference or system preference
  const savedMode = localStorage.getItem('darkMode');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedMode === 'enabled' || (!savedMode && systemPrefersDark)) {
    body.classList.add('dark-mode');
    darkToggle.checked = true;
  }

  darkToggle.addEventListener('change', () => {
    if (darkToggle.checked) {
      body.classList.add('dark-mode');
      localStorage.setItem('darkMode', 'enabled');
    } else {
      body.classList.remove('dark-mode');
      localStorage.setItem('darkMode', 'disabled');
    }
  });

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('darkMode')) {
      if (e.matches) {
        body.classList.add('dark-mode');
        darkToggle.checked = true;
      } else {
        body.classList.remove('dark-mode');
        darkToggle.checked = false;
      }
    }
  });
}

// Active Section Highlight
function initSectionObserver() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${currentId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
}

// Smooth Scrolling
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      if (this.getAttribute('href') === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        const headerHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Contact Form Handling
function initContactForm() {
  if (!contactForm) return;

  const formFields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message')
  };

  const errorElements = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    phone: document.getElementById('phoneError'),
    subject: document.getElementById('subjectError'),
    message: document.getElementById('messageError')
  };

  const submitBtn = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');
  const submittedData = document.getElementById('submittedData');
  const sendAnotherBtn = document.getElementById('sendAnotherBtn');

  // Validation functions
  const validators = {
    name: (value) => {
      if (!value.trim()) return 'Nama lengkap wajib diisi';
      if (value.trim().length < 2) return 'Nama terlalu pendek';
      if (value.trim().length > 50) return 'Nama terlalu panjang (maks 50 karakter)';
      return '';
    },
    
    email: (value) => {
      if (!value.trim()) return 'Email wajib diisi';
      if (!/^\S+@\S+\.\S+$/.test(value)) return 'Format email tidak valid';
      return '';
    },
    
    phone: (value) => {
      if (value && !/^[\d\s\-\+\(\)]{10,15}$/.test(value.replace(/\s/g, ''))) {
        return 'Format nomor telepon tidak valid (10-15 digit)';
      }
      return '';
    },
    
    subject: (value) => {
      if (!value.trim()) return 'Subjek wajib diisi';
      if (value.trim().length < 5) return 'Subjek terlalu pendek (minimal 5 karakter)';
      if (value.trim().length > 100) return 'Subjek terlalu panjang (maks 100 karakter)';
      return '';
    },
    
    message: (value) => {
      if (!value.trim()) return 'Pesan wajib diisi';
      if (value.trim().length < 10) return 'Pesan terlalu pendek (minimal 10 karakter)';
      if (value.trim().length > 1000) return 'Pesan terlalu panjang (maks 1000 karakter)';
      return '';
    }
  };

  // Real-time validation
  Object.keys(formFields).forEach(fieldName => {
    const field = formFields[fieldName];
    const errorElement = errorElements[fieldName];

    if (field && errorElement) {
      field.addEventListener('blur', () => validateField(fieldName));
      field.addEventListener('input', () => {
        if (errorElement.textContent) {
          validateField(fieldName);
        }
      });
    }
  });

  function validateField(fieldName) {
    const field = formFields[fieldName];
    const errorElement = errorElements[fieldName];
    const value = field.value;
    const error = validators[fieldName](value);

    if (error) {
      field.classList.add('error');
      errorElement.textContent = error;
      field.classList.add('is-invalid');
      return false;
    } else {
      field.classList.remove('error');
      errorElement.textContent = '';
      field.classList.remove('is-invalid');
      return true;
    }
  }

  function validateForm() {
    let isValid = true;
    
    Object.keys(validators).forEach(fieldName => {
      if (!validateField(fieldName)) {
        isValid = false;
      }
    });
    
    return isValid;
  }

  function showSubmittedData(formData) {
    document.getElementById('sentName').textContent = formData.name;
    document.getElementById('sentEmail').textContent = formData.email;
    document.getElementById('sentPhone').textContent = formData.phone || '-';
    document.getElementById('sentSubject').textContent = formData.subject;
    document.getElementById('sentMessage').textContent = formData.message;
    document.getElementById('sentTime').textContent = new Date(formData.timestamp).toLocaleString('id-ID');
    
    contactForm.style.display = 'none';
    submittedData.style.display = 'block';
    submittedData.setAttribute('aria-hidden', 'false');
  }

  function resetForm() {
    contactForm.reset();
    contactForm.style.display = 'block';
    submittedData.style.display = 'none';
    submittedData.setAttribute('aria-hidden', 'true');
    
    // Reset validation states
    Object.keys(formFields).forEach(fieldName => {
      formFields[fieldName].classList.remove('error', 'is-invalid');
      errorElements[fieldName].textContent = '';
    });
  }

  // Form submission
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showNotification('Harap perbaiki error pada form', 'error');
      return;
    }

    const formData = {
      name: formFields.name.value.trim(),
      email: formFields.email.value.trim(),
      phone: formFields.phone.value.trim(),
      subject: formFields.subject.value.trim(),
      message: formFields.message.value.trim(),
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      id: Date.now()
    };

    // Show loading state
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Mengirim...';

    try {
      // Save to localStorage
      saveToLocalStorage(formData);
      
      // Simulate API call (replace with actual API endpoint)
      await simulateApiCall(formData);
      
      // Show success
      showSubmittedData(formData);
      showNotification('Pesan berhasil dikirim dan disimpan!', 'success');
      
      // Update comments display
      loadComments();
      updateStorageInfo();
      
    } catch (error) {
      console.error('Form submission error:', error);
      showNotification('Terjadi kesalahan, tetapi pesan telah disimpan secara lokal', 'warning');
      saveToLocalStorage(formData); // Save anyway
      showSubmittedData(formData);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });

  function saveToLocalStorage(formData) {
    try {
      const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      submissions.push(formData);
      localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
      console.log('Data saved to localStorage');
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      showNotification('Gagal menyimpan ke localStorage', 'error');
    }
  }

  async function simulateApiCall(formData) {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Simulated API call with data:', formData);
        resolve({ status: 'success' });
      }, 1500);
    });
  }

  // Send another button
  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', resetForm);
  }
}

// WhatsApp Widget
function initWhatsAppWidget() {
  if (!whatsappWidget) return;

  const phoneNumber = "6287838495465";
  const defaultMessage = "Halo, saya ingin bertanya tentang jurusan RPL di SMK Muhammadiyah 1 Yogyakarta";

  let isOpen = false;

  whatsappHeader.addEventListener('click', () => {
    isOpen = !isOpen;
    whatsappContent.style.display = isOpen ? 'block' : 'none';
    whatsappWidget.classList.toggle('open', isOpen);
    
    // Update arrow
    const arrow = whatsappHeader.querySelector('.whatsapp-arrow');
    arrow.textContent = isOpen ? '▼' : '▲';
  });

  whatsappButton.addEventListener('click', () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    
    // Track click
    console.log('WhatsApp button clicked');
    
    // Close widget after click
    whatsappContent.style.display = 'none';
    whatsappWidget.classList.remove('open');
    const arrow = whatsappHeader.querySelector('.whatsapp-arrow');
    arrow.textContent = '▲';
  });

  // Auto-close when clicking outside
  document.addEventListener('click', (e) => {
    if (isOpen && !whatsappWidget.contains(e.target)) {
      isOpen = false;
      whatsappContent.style.display = 'none';
      whatsappWidget.classList.remove('open');
      const arrow = whatsappHeader.querySelector('.whatsapp-arrow');
      arrow.textContent = '▲';
    }
  });
}

// Comments Management
function initCommentsSystem() {
  if (!commentsContainer) return;

  // Load comments on page load
  loadComments();
  updateStorageInfo();

  // Refresh button (if exists)
  const refreshBtn = document.getElementById('refreshComments');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      loadComments();
      updateStorageInfo();
      showNotification('Komentar diperbarui!', 'success');
    });
  }

  // Clear storage button (if exists)
  const clearStorageBtn = document.getElementById('clearStorage');
  if (clearStorageBtn) {
    clearStorageBtn.addEventListener('click', () => {
      if (confirm('Apakah Anda yakin ingin menghapus SEMUA pesan yang tersimpan? Tindakan ini tidak dapat dibatalkan.')) {
        localStorage.removeItem('contactSubmissions');
        loadComments();
        updateStorageInfo();
        showNotification('Semua pesan berhasil dihapus!', 'success');
      }
    });
  }
}

function loadComments() {
  if (!commentsContainer) return;

  try {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    
    if (submissions.length === 0) {
      commentsContainer.innerHTML = `
        <div class="text-center py-4 text-muted" id="noComments">
          <p>Belum ada pesan. Jadilah yang pertama mengirim pesan!</p>
        </div>
      `;
      return;
    }
    
    // Sort by date (newest first)
    submissions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    commentsContainer.innerHTML = '';
    
    submissions.forEach((submission, index) => {
      const commentCard = createCommentCard(submission, index);
      commentsContainer.appendChild(commentCard);
    });
    
  } catch (error) {
    console.error('Error loading comments:', error);
    commentsContainer.innerHTML = `
      <div class="text-center py-4 text-danger">
        <p>Error loading comments: ${error.message}</p>
      </div>
    `;
  }
}

function createCommentCard(submission, index) {
  const date = new Date(submission.timestamp);
  const formattedDate = date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  
  const initials = submission.name.split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .substring(0, 2);
  
  const card = document.createElement('div');
  card.className = 'comment-card';
  card.dataset.id = submission.id;
  
  card.innerHTML = `
    <div class="comment-header">
      <div class="comment-author">
        <div class="avatar">${escapeHtml(initials)}</div>
        <div class="comment-meta">
          <h4 class="comment-name">${escapeHtml(submission.name)}</h4>
          <span class="comment-email">${escapeHtml(submission.email)}</span>
        </div>
      </div>
      <span class="comment-time">${formattedDate}</span>
    </div>
    
    <div class="comment-content">
      <div class="comment-subject">
        📌 ${escapeHtml(submission.subject)}
      </div>
      <div class="comment-text">
        ${escapeHtml(submission.message)}
      </div>
    </div>
    
    <div class="comment-footer">
      <div class="comment-contact">
        ${submission.phone ? `📱 ${escapeHtml(submission.phone)}` : ''}
      </div>
      <div class="comment-actions">
        <button class="comment-delete btn btn-sm btn-outline-danger" data-id="${submission.id}">
          Hapus
        </button>
      </div>
    </div>
  `;
  
  // Add delete button event listener
  const deleteBtn = card.querySelector('.comment-delete');
  deleteBtn.addEventListener('click', () => deleteComment(submission.id));
  
  return card;
}

function deleteComment(id) {
  if (!confirm('Apakah Anda yakin ingin menghapus pesan ini?')) return;
  
  try {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    const filtered = submissions.filter(sub => sub.id !== id);
    
    localStorage.setItem('contactSubmissions', JSON.stringify(filtered));
    loadComments();
    updateStorageInfo();
    
    showNotification('Pesan berhasil dihapus!', 'success');
  } catch (error) {
    console.error('Error deleting comment:', error);
    showNotification('Gagal menghapus pesan', 'error');
  }
}

function updateStorageInfo() {
  if (!storageCount || !storageProgress) return;

  try {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    const count = submissions.length;
    
    storageCount.textContent = count;
    
    // Calculate storage usage percentage (estimate)
    const totalData = JSON.stringify(submissions).length;
    const maxStorage = 5 * 1024 * 1024; // 5MB
    const usedPercentage = (totalData / maxStorage) * 100;
    
    storageProgress.style.width = `${Math.min(usedPercentage, 100)}%`;
    
    // Update color based on usage
    if (usedPercentage > 80) {
      storageProgress.style.background = 'linear-gradient(90deg, #ff6b6b, #ff8e53)';
    } else if (usedPercentage > 50) {
      storageProgress.style.background = 'linear-gradient(90deg, #ffd166, #ffb347)';
    } else {
      storageProgress.style.background = 'linear-gradient(90deg, var(--primary), var(--secondary))';
    }
    
  } catch (error) {
    console.error('Error updating storage info:', error);
  }
}

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Notification System
function initNotificationSystem() {
  // Create notification container if it doesn't exist
  if (!document.querySelector('.notification-container')) {
    const notificationContainer = document.createElement('div');
    notificationContainer.className = 'notification-container';
    notificationContainer.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      z-index: 9999;
      max-width: 300px;
    `;
    document.body.appendChild(notificationContainer);
  }

  window.showNotification = function(message, type = 'info') {
    const container = document.querySelector('.notification-container');
    if (!container) return;

    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'success' ? 'success' : type === 'error' ? 'danger' : type === 'warning' ? 'warning' : 'info'} alert-dismissible fade show`;
    notification.style.cssText = `
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      margin-bottom: 10px;
      animation: slideInRight 0.3s ease;
    `;
    
    notification.innerHTML = `
      <strong>${type === 'success' ? '✓' : type === 'error' ? '✗' : type === 'warning' ? '⚠' : 'ℹ'}</strong>
      <span class="ms-2">${message}</span>
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    container.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 5000);
  };
}

// Performance Monitoring
function initPerformanceMonitoring() {
  // Log page load performance
  window.addEventListener('load', () => {
    if ('performance' in window) {
      const navigation = performance.getEntriesByType('navigation')[0];
      if (navigation) {
        console.log('Page load time:', navigation.loadEventEnd - navigation.fetchStart, 'ms');
      }
    }
  });

  // Lazy loading for images
  const images = document.querySelectorAll('img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
}

// Keyboard Navigation
function initKeyboardNavigation() {
  document.addEventListener('keydown', (e) => {
    // Skip if user is typing in form
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) {
      return;
    }

    // Escape key closes modals/dropdowns
    if (e.key === 'Escape') {
      // Close WhatsApp widget
      if (whatsappContent.style.display === 'block') {
        whatsappContent.style.display = 'none';
        whatsappWidget.classList.remove('open');
        const arrow = whatsappHeader?.querySelector('.whatsapp-arrow');
        if (arrow) arrow.textContent = '▲';
      }
    }

    // Tab key navigation enhancement
    if (e.key === 'Tab') {
      document.documentElement.classList.add('keyboard-navigation');
    }
  });

  document.addEventListener('mousedown', () => {
    document.documentElement.classList.remove('keyboard-navigation');
  });
}

// Error Boundary
function initErrorHandling() {
  window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    showNotification('Terjadi kesalahan pada aplikasi', 'error');
  });

  window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    showNotification('Terjadi kesalahan pada aplikasi', 'error');
    e.preventDefault();
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  try {
    initDarkMode();
    initSectionObserver();
    initSmoothScrolling();
    initContactForm();
    initWhatsAppWidget();
    initCommentsSystem();
    initNotificationSystem();
    initPerformanceMonitoring();
    initKeyboardNavigation();
    initErrorHandling();

    console.log('✅ All features initialized successfully');
  } catch (error) {
    console.error('❌ Error initializing features:', error);
  }
});

// Service Worker Registration (Progressive Web App)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  .keyboard-navigation *:focus {
    outline: 2px solid var(--primary) !important;
    outline-offset: 2px !important;
  }
`;
document.head.appendChild(style);

// Export for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initDarkMode,
    initContactForm,
    initWhatsAppWidget,
    initCommentsSystem
  };
}