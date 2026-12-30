(() => {
  'use strict';

  const DEMO_EMAIL = 'hello@gardens.example';

  /* ============================================================
     1. Single-tree Responsive Navigation (Popover + ResizeObserver)
     ============================================================ */
  const header = document.getElementById('site-header');
  const headerInner = document.getElementById('header-inner');
  const menuButton = document.querySelector('.menu-button');
  const siteMenu = document.getElementById('site-menu');
  const navLinks = siteMenu ? [...siteMenu.querySelectorAll('a[href^="#"]')] : [];
  const hasNativePopover = Object.hasOwn(HTMLElement.prototype, 'popover');

  let lastHeaderWidth = 0;

  const isMenuOpen = () => {
    if (!siteMenu) return false;
    if (hasNativePopover && siteMenu.hasAttribute('popover')) {
      return siteMenu.matches(':popover-open');
    }
    return siteMenu.classList.contains('is-fallback-open');
  };

  const closeMenu = () => {
    if (!siteMenu) return;
    if (hasNativePopover && siteMenu.hasAttribute('popover') && siteMenu.matches(':popover-open')) {
      siteMenu.hidePopover();
    } else {
      siteMenu.classList.remove('is-fallback-open');
      menuButton?.setAttribute('aria-expanded', 'false');
    }
  };

  const measureNav = (force = false) => {
    if (!header || !headerInner || !siteMenu || !menuButton) return;

    const currentWidth = headerInner.clientWidth;
    const currentlyWide = header.classList.contains('is-wide');

    // Only re-expand from collapsed state when the header actually grew, avoiding resize thrash.
    if (!force && !currentlyWide && currentWidth <= lastHeaderWidth) {
      return;
    }
    lastHeaderWidth = currentWidth;

    const wasOpen = isMenuOpen();
    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    siteMenu.removeAttribute('popover');
    siteMenu.classList.remove('is-fallback-open');

    const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth + 1;

    if (fitsInline) {
      menuButton.setAttribute('aria-expanded', 'false');
    } else {
      header.classList.remove('is-wide');
      if (hasNativePopover) {
        siteMenu.setAttribute('popover', 'auto');
        if (wasOpen) {
          siteMenu.showPopover();
        }
      } else if (wasOpen) {
        siteMenu.classList.add('is-fallback-open');
      }
      menuButton.setAttribute('aria-expanded', String(isMenuOpen()));
    }

    requestAnimationFrame(() => header.classList.remove('is-measuring'));
  };

  if (siteMenu && menuButton) {
    if (hasNativePopover) {
      const syncMenuExpanded = (event) => {
        menuButton.setAttribute('aria-expanded', String(event.newState === 'open'));
      };
      siteMenu.addEventListener('beforetoggle', syncMenuExpanded);
      siteMenu.addEventListener('toggle', syncMenuExpanded);
    } else {
      // Lightweight fallback if Popover API is unsupported
      menuButton.addEventListener('click', () => {
        const nextOpen = !siteMenu.classList.contains('is-fallback-open');
        siteMenu.classList.toggle('is-fallback-open', nextOpen);
        menuButton.setAttribute('aria-expanded', String(nextOpen));
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isMenuOpen()) {
          closeMenu();
          menuButton.focus();
        }
      });
      document.addEventListener('click', (event) => {
        if (isMenuOpen() && !event.target.closest('.site-nav')) {
          closeMenu();
        }
      });
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (!header.classList.contains('is-wide')) {
          closeMenu();
        }
      });
    });

    measureNav(true);

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => measureNav(false));
      ro.observe(header);
      ro.observe(siteMenu);
    } else {
      window.addEventListener('resize', () => measureNav(true));
    }
  }

  /* ============================================================
     2. Scrollspy aria-current Sync (Native :target-current + fallback)
     ============================================================ */
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (navLinks.length && trackedSections.length) {
    const firstSection = trackedSections[0];
    const updateAtTopState = () => {
      if (!header || !firstSection) return false;
      const headerHeight = header.getBoundingClientRect().height || 72;
      const threshold = Math.max(120, firstSection.offsetTop - headerHeight - 160);
      const atTop = window.scrollY < threshold;
      header.classList.toggle('is-at-top', atTop);
      return atTop;
    };

    if (CSS.supports('scroll-target-group: auto')) {
      let scrollRaf1 = null;
      let scrollRaf2 = null;
      let settleTimer = null;

      const syncAriaCurrent = () => {
        const atTop = updateAtTopState();
        const activeLink = atTop ? null : siteMenu.querySelector('a:target-current');
        navLinks.forEach((link) => {
          link.setAttribute('aria-current', link === activeLink ? 'true' : 'false');
        });
      };

      const scheduleSync = () => {
        if (scrollRaf1) cancelAnimationFrame(scrollRaf1);
        if (scrollRaf2) cancelAnimationFrame(scrollRaf2);
        clearTimeout(settleTimer);
        // Wait two frames so the browser finishes updating :target-current after scroll/jump.
        scrollRaf1 = requestAnimationFrame(() => {
          scrollRaf1 = null;
          scrollRaf2 = requestAnimationFrame(() => {
            scrollRaf2 = null;
            syncAriaCurrent();
          });
        });
        settleTimer = setTimeout(syncAriaCurrent, 120);
      };

      scheduleSync();
      document.addEventListener('scrollend', scheduleSync);
      window.addEventListener('scroll', scheduleSync, { passive: true });
      window.addEventListener('resize', scheduleSync, { passive: true });
    } else if ('IntersectionObserver' in window) {
      updateAtTopState();
      window.addEventListener(
        'scroll',
        () => {
          if (updateAtTopState()) {
            navLinks.forEach((link) => {
              link.classList.remove('target-current');
              link.setAttribute('aria-current', 'false');
            });
          }
        },
        { passive: true }
      );
      const observer = new IntersectionObserver(
        (entries) => {
          if (updateAtTopState()) return;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isActive = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('target-current', isActive);
              link.setAttribute('aria-current', String(isActive));
            });
          });
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
      );
      trackedSections.forEach((section) => observer.observe(section));
    }
  }

  /* ============================================================
     3. Product Search & Delivery Frequency Filter
     ============================================================ */
  const searchInput = document.getElementById('box-search');
  const clearSearchBtn = document.getElementById('clear-search');
  const filterChips = [...document.querySelectorAll('.filter-chip')];
  const boxCards = [...document.querySelectorAll('.box-card')];
  const resultsStatus = document.getElementById('results-status');
  const noResults = document.getElementById('no-results');
  const noResultsTerm = document.getElementById('no-results-term');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  let activeFrequency = 'all';

  const applyBoxFilters = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    boxCards.forEach((card) => {
      const freq = card.dataset.frequency || '';
      const haystack = `${card.dataset.keywords || ''} ${card.textContent}`.toLowerCase();
      const matchesFreq = activeFrequency === 'all' || freq === activeFrequency;
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesFreq && matchesQuery;

      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (clearSearchBtn) {
      clearSearchBtn.hidden = query.length === 0;
    }

    if (resultsStatus) {
      resultsStatus.textContent =
        visibleCount === 1
          ? `Showing 1 of ${boxCards.length} boxes.`
          : `Showing ${visibleCount} of ${boxCards.length} boxes.`;
    }

    if (noResults) {
      const isEmpty = visibleCount === 0;
      noResults.hidden = !isEmpty;
      if (isEmpty && noResultsTerm) {
        if (query) {
          noResultsTerm.textContent = `"${searchInput.value.trim()}"`;
        } else {
          noResultsTerm.textContent = `the "${activeFrequency}" filter`;
        }
      }
    }
  };

  searchInput?.addEventListener('input', applyBoxFilters);

  clearSearchBtn?.addEventListener('click', () => {
    if (!searchInput) return;
    searchInput.value = '';
    applyBoxFilters();
    searchInput.focus();
  });

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFrequency = chip.dataset.filter || 'all';
      filterChips.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn === chip));
      });
      applyBoxFilters();
    });
  });

  resetFiltersBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    activeFrequency = 'all';
    filterChips.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === 'all'));
    });
    applyBoxFilters();
    searchInput?.focus();
  });

  /* ============================================================
     4. Gardening Advice Accordion: Expand All / Collapse All
     ============================================================ */
  const adviceAccordion = document.getElementById('advice-guides');
  const toggleAllBtn = adviceAccordion?.querySelector('[command="--toggle-all"]');

  const setAllAdvice = (expand) => {
    if (!adviceAccordion) return;
    adviceAccordion.querySelectorAll(':scope > details').forEach((item) => {
      item.open = expand;
    });
    syncToggleAllButton();
  };

  const syncToggleAllButton = () => {
    if (!adviceAccordion || !toggleAllBtn) return;
    const items = [...adviceAccordion.querySelectorAll(':scope > details')];
    const allOpen = items.length > 0 && items.every((item) => item.open);
    toggleAllBtn.setAttribute('aria-expanded', String(allOpen));
  };

  if (adviceAccordion && toggleAllBtn) {
    if (Object.hasOwn(HTMLButtonElement.prototype, 'commandForElement')) {
      document.addEventListener(
        'command',
        (event) => {
          if (event.command !== '--toggle-all' || event.target !== adviceAccordion) return;
          const expand = event.source.getAttribute('aria-expanded') !== 'true';
          setAllAdvice(expand);
        },
        { capture: true }
      );
    } else {
      toggleAllBtn.addEventListener('click', () => {
        const expand = toggleAllBtn.getAttribute('aria-expanded') !== 'true';
        setAllAdvice(expand);
        syncToggleAllButton();
      });
    }

    document.addEventListener(
      'toggle',
      (event) => {
        if (event.target.matches('#advice-guides > details')) {
          syncToggleAllButton();
        }
      },
      { capture: true }
    );

    syncToggleAllButton();
  }

  /* ============================================================
     5. Pre-select Box Interest in Contact Form
     ============================================================ */
  const interestSelect = document.getElementById('contact-interest');
  const nameInput = document.getElementById('contact-name');

  document.querySelectorAll('[data-interest]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetInterest = trigger.dataset.interest;
      if (interestSelect && targetInterest) {
        const matchingOption = [...interestSelect.options].find(
          (opt) => opt.value === targetInterest
        );
        if (matchingOption) {
          interestSelect.value = matchingOption.value;
        }
      }
      // Give smooth scroll a brief moment before focusing name if triggered from above
      setTimeout(() => {
        nameInput?.focus({ preventScroll: true });
      }, 280);
    });
  });

  /* ============================================================
     6. Accessible Form Validation (:user-invalid + ARIA live sync)
     ============================================================ */
  const form = document.getElementById('enquiry-form');
  const draftResult = document.getElementById('draft-result');
  const draftSummary = document.getElementById('draft-summary');
  const draftMailtoLink = document.getElementById('draft-mailto-link');
  const copyDraftBtn = document.getElementById('copy-draft-btn');
  const copyFeedback = document.getElementById('copy-feedback');
  const copyFallback = document.getElementById('copy-fallback');
  const draftPreview = document.getElementById('draft-preview');

  let lastDraftPlainText = '';

  const validateTrimmedFields = (el) => {
    if (!el || !el.setCustomValidity) return;
    if (el.id === 'contact-name') {
      const trimmed = el.value.trim();
      if (el.value.length > 0 && trimmed.length === 0) {
        el.setCustomValidity('Please enter your name (not just spaces).');
      } else {
        el.setCustomValidity('');
      }
    } else if (el.id === 'contact-message') {
      const trimmed = el.value.trim();
      if (el.value.length > 0 && trimmed.length < 10) {
        el.setCustomValidity('Please write at least 10 non-space characters.');
      } else {
        el.setCustomValidity('');
      }
    }
  };

  const linkError = (el, shown) => {
    const errorId = el.dataset?.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  if (form) {
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.classList.add('visually-hidden');
    document.body.append(announcer);

    let announceTimer;
    let announcedField;
    const flagged = new WeakSet();
    const announced = new WeakSet();
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyFallback = new WeakMap();

    const spokenText = (node) => {
      const copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
        n.replaceWith(`${n.getAttribute('aria-label')}: `);
      });
      return copy.textContent.replace(/\s+/g, ' ').trim();
    };

    const announceError = (el) => {
      const error = document.getElementById(el.dataset.error);
      if (!error) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + spokenText(error);
      }, 500);
    };

    const isFieldInvalid = (el) => {
      if (el.classList.contains('user-invalid-fallback')) return true;
      if (supportsUserInvalid) {
        return el.matches(':user-invalid');
      }
      return false;
    };

    const syncAria = (el, shouldAnnounce = false) => {
      if (!el.matches?.('input, select, textarea')) return;
      const invalid = isFieldInvalid(el);
      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    const updateFallbackClasses = (el) => {
      const valid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !valid);
      el.classList.toggle('user-valid-fallback', valid);
    };

    const hideDraft = () => {
      if (draftResult) draftResult.hidden = true;
      if (copyFeedback) copyFeedback.textContent = '';
      if (copyFallback) copyFallback.hidden = true;
      if (draftPreview) draftPreview.value = '';
      lastDraftPlainText = '';
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

    form.addEventListener(
      'blur',
      (event) => {
        const el = event.target;
        validateTrimmedFields(el);
        if (el.checkValidity && (!supportsUserInvalid || el.classList.contains('user-invalid-fallback') || el.classList.contains('user-valid-fallback'))) {
          const state = dirtyFallback.get(el) || { interacted: false, blurred: false };
          state.blurred = true;
          dirtyFallback.set(el, state);
          if (state.interacted) updateFallbackClasses(el);
        }
        syncAria(el, true);
      },
      true
    );

    form.addEventListener('input', (event) => {
      const el = event.target;
      validateTrimmedFields(el);
      if (el.checkValidity && (!supportsUserInvalid || el.classList.contains('user-invalid-fallback') || el.classList.contains('user-valid-fallback'))) {
        const state = dirtyFallback.get(el) || { interacted: false, blurred: false };
        state.interacted = true;
        dirtyFallback.set(el, state);
        if (state.blurred) updateFallbackClasses(el);
      }
      if (el.hasAttribute('aria-invalid')) syncAria(el);
    });

    form.addEventListener(
      'change',
      (event) => {
        const el = event.target;
        validateTrimmedFields(el);
        if (el.checkValidity && (!supportsUserInvalid || el.classList.contains('user-invalid-fallback') || el.classList.contains('user-valid-fallback'))) {
          const state = dirtyFallback.get(el) || { interacted: false, blurred: false };
          state.interacted = true;
          dirtyFallback.set(el, state);
          if (state.blurred) updateFallbackClasses(el);
        }
        syncAria(el, true);
      },
      true
    );

    form.addEventListener('reset', () => {
      hideDraft();
      setTimeout(() => {
        [...form.elements].forEach((el) => {
          if (!el.matches?.('input, select, textarea')) return;
          el.setCustomValidity?.('');
          dirtyFallback.delete(el);
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          syncAria(el);
        });
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const fields = [...form.elements].filter((el) => el.matches?.('input, select, textarea'));
      fields.forEach((el) => validateTrimmedFields(el));

      if (!form.checkValidity()) {
        hideDraft();
        let firstInvalid = null;
        fields.forEach((el) => {
          if (!el.validity.valid) {
            dirtyFallback.set(el, { interacted: true, blurred: true });
            updateFallbackClasses(el);
            syncAria(el, false);
            if (!firstInvalid) firstInvalid = el;
          } else {
            el.classList.remove('user-invalid-fallback');
            syncAria(el, false);
          }
        });
        if (firstInvalid) {
          announceError(firstInvalid);
          announced.add(firstInvalid);
          firstInvalid.focus();
        }
        return;
      }

      fields.forEach((el) => {
        el.classList.remove('user-invalid-fallback');
        syncAria(el, false);
      });

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const interest = String(data.get('interest') || 'General enquiry').trim();
      const region = String(data.get('region') || 'Not specified').trim();
      const message = String(data.get('message') || '').trim();

      const subject = `Gardens enquiry: ${interest}`;
      const bodyLines = [
        `Name: ${name}`,
        `Reply email: ${email}`,
        `Interest: ${interest}`,
        `Region: ${region}`,
        '',
        'Message:',
        message,
      ];
      const body = bodyLines.join('\n');
      lastDraftPlainText = `To: ${DEMO_EMAIL}\nSubject: ${subject}\n\n${body}`;

      const mailtoHref = `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (draftMailtoLink) {
        draftMailtoLink.href = mailtoHref;
      }
      if (draftPreview) {
        draftPreview.value = lastDraftPlainText;
      }
      if (copyFallback) {
        copyFallback.hidden = true;
      }
      if (draftSummary) {
        draftSummary.textContent = `Prepared a draft enquiry for "${interest}" from ${name} (${email}). Open it in your email app or copy the text below. Nothing was saved to a server.`;
      }
      if (copyFeedback) {
        copyFeedback.textContent = '';
      }
      if (draftResult) {
        draftResult.hidden = false;
        draftResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    copyDraftBtn?.addEventListener('click', async () => {
      if (!lastDraftPlainText) return;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(lastDraftPlainText);
          if (copyFallback) copyFallback.hidden = true;
          if (copyFeedback) copyFeedback.textContent = 'Enquiry text copied to clipboard.';
        } else {
          throw new Error('Clipboard unavailable');
        }
      } catch {
        if (copyFallback && draftPreview) {
          draftPreview.value = lastDraftPlainText;
          copyFallback.hidden = false;
          draftPreview.focus();
          draftPreview.select();
        }
        if (copyFeedback) {
          copyFeedback.textContent = 'Automatic copy is blocked by this browser. Your draft text is selected below — copy it or use "Open email app".';
        }
      }
    });
  }
})();
