(function () {
  'use strict';

  var STORAGE_KEY = 'famaro_cms_repository_v1';

  var DEFAULT_DATA = {
    siteSettings: {
      brandName: 'فامارو',
      logoUrl:
        'https://lh3.googleusercontent.com/aida/ALJJyrCVf9muTE46PAC7xzZXrVvAlpazrx6x9pmnPea3SCdFQeiFmEf8wUz6MtUljtWqY0iMF-r2P50ocQUxAAO3zbi_XS6KM-SHjuuLizwBn-5TloyOb2-YdtU2UVb8CKEV1EEUagL5Tb2qnCC2q__Bbarg_DVRxmLce3jhN095kmf7DhL4FeuB9tjsQDM-gLI5zIk-cOgjiDcwT3EOdutwa9_lEDHj4aINgJZimO0PCurNiJ2mLPwx16znG3HRewrtKSd6sg',
      footerAbout:
        'فروشگاه تخصصی پوشاک زنانه و بچه‌گانه، اکسسوری و لباس زیر با تمرکز بر کیفیت، سادگی و اصالت طراحی.',
      supportPhone: '09391910717',
      telegramUrl: 'https://t.me/famaroStore',
      torobUrl: 'https://torob.com',
      enamadUrl: 'https://trustseal.enamad.ir/',
      copyrightText: 'تمامی حقوق برای فروشگاه فامارو محفوظ است.',
      shippingNotice: 'ارسال به سراسر ایران با پست پیشتاز (۳ الی ۵ روز کاری)',
      destinationCardDisplay: '6037-9975-9842-1104',
      destinationCardRaw: '6037997598421104',
      addToCartLabel: 'افزودن به سبد',
      buyTelegramLabel: 'خرید از تلگرام',
    },
    products: [
      {
        id: 1,
        code: 'FMR-1001',
        title: 'بلوز آستین بلند زنانه دورس بدون کرک وارداتی',
        category: 'بافت و پالتو',
        description: 'قواره‌دار با دوخت تمیز و پارچه لطیف مناسب چهارفصل',
        price: 1980000,
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrAhtSb8FlzH0kR41pvagVUmE_0l9se0reJ32veyXExEDFmQOoZyTRjEuSnmlvgH6JqLdhEWROqatC4Gm-cF0ZrHDhAcuAdcd7Qcp8rPzXU2KTXNdq2o4zASkqLRFMCXs9Wi03S1fvQ9gbjH9j_N0zRmvjs6G4tcSBw3iohr2kPPdQPhnkOP2Xy5cv25wBgUhBEigoD7dds2Fvj42pNv4804RLPN57g3FQhKKe7ILR45A2uaTDQsX7Hb7VUbV9635A',
        origin: 'وارداتی',
        fabric: 'دورس بدون کرک',
        sizes: ['M', 'L', 'XL'],
        isDiscounted: true,
      },
      {
        id: 2,
        code: 'FMR-1002',
        title: 'بلوز جین زنانه مدل آستین چین‌دار وارداتی',
        category: 'پوشاک زنانه',
        description: 'مدل قواره‌دار با آستین‌های چین‌دار و پارچه جین سبک',
        price: 1200000,
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrDK5gD6lL1kw1ngeBXztD7HHMGM81m_IJjVxsEZmP8TcTfKfyqDGsodl3X0uj33RFLDKVvwy25fRj7cVqK43EnzJYAIbTyvjQg4Kq7sZalOAh8uCNiVssmzfrbDhPtsN1fd8LYlwZFwWbbNmvrd2wpRjfOdCB36LzSs_zAqp-YJgcw-rCWbsvE5OPneVCZtUUIzgTitvhP6fVmPmNTLmN9SX7YJWTS38wEvhihkSYetKxHS97VrCZynAO9tg',
        origin: 'بنگلادش',
        fabric: 'جین سبک',
        sizes: ['S', 'M', 'L', 'XL'],
        isDiscounted: false,
      },
      {
        id: 3,
        code: 'FMR-1003',
        title: 'ست دو تکه سرهمی جورابدار و کلاه نوزادی ترک',
        category: 'پوشاک بچه‌گانه',
        description: 'برند bebelinna با نخ پنبه‌ای نرم و ضدحساسیت',
        price: 2980000,
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrARt_NzrKqB6_5UhrarF_vLQdZPUEGmDDL0PNT0B0sP0hD1M6mrrID1CQG9Es9GZGKcdudKclmkFtunFbuNx3yHgW-3rPNKD6ympvcQQFRXgee6DqlgaWzgR6N6aGS_7RqMpGoGDhyRWQEIVkXyEc7goiPGVNf57SV5RuCX_C8pUMhdAu8sdzpLhlwHjIeD2-3SbToAjHeQDdtTudspm5bB5okIMbH9bYThYNKq-ucd9rmh3pHcf41Z4amAUSs',
        origin: 'ترکیه (bebelinna)',
        fabric: 'نخ پنبه‌ای نرم و ضدحساسیت',
        sizes: ['0-3 ماه', '3-6 ماه', '6-9 ماه'],
        isDiscounted: false,
      },
      {
        id: 4,
        code: 'FMR-1004',
        title: 'شلوار جین زنانه کشی (کمر کش) وارداتی',
        category: 'پوشاک زنانه',
        description: 'تن‌خور راحت با کمر کشی و پارچه جین باکیفیت',
        price: 2800000,
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrBk_oCqEpaR11NgQcvjTd_KCCdYcW35jUOZEHi1GZugzf81ZeBID1w8vgzfiNKYqZ1TQ2tbwSojy_D7QekzVVhQjojxzQXMm6OwX-3KaK2Yh0MqK4hkI52mbyFg5cALyICYursxF4XxoHTVQ_V5cPp_ifZ8NkPwA9sf2RZE-ME87QLNII9dfvEF3A3PRE8Q2RiP77cvVC5308Sv7KLUWnW4JMs-LWvWNrtCS3OlR0_2i29gDqVjCl1DRdHJ37I',
        origin: 'وارداتی',
        fabric: 'جین کشی باکیفیت',
        sizes: ['36', '38', '40', '42', '44'],
        isDiscounted: true,
      },
      {
        id: 5,
        code: 'FMR-1005',
        title: 'شورت زنانه لامبادا فانتزی گیپوری',
        category: 'لباس زیر و راحتی',
        description: 'طراحی ظریف گیپوری با دوخت تمیز و پارچه لطیف',
        price: 385000,
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrDWJJ04x4OOqKAmeJeWizMsfQP5kSIOLHTa2vQTZrgOkJKeIZQ3Fl3SV_IYfaAC1ccAczytH4N3fcgiwvYAUHSFVfuV4uS3SLbybWn9PR08GlXgbu7oK89t4pA8WGiu-iZDMcIbJ7iLhs1AqUoRmBxNurW1WtCQJAYVxpkltZVL4t3XtUmlskMkVW9LW7kfCU_I03xmPoIgmQ6SFuGCpSeIIcY94ZiQEswnJWVaunnJdQthEUpiA70iuY7W',
        origin: 'وارداتی',
        fabric: 'گیپور لطیف',
        sizes: ['فری‌سایز'],
        isDiscounted: false,
      },
      {
        id: 6,
        code: 'FMR-1006',
        title: 'بلوز مشکی زنانه آستین پف توری ترکیه',
        category: 'کالکشن مجلسی',
        description: 'برش شیک مجلسی با آستین توری ظریف محصول ترکیه',
        price: 990000,
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrARMzkD_FS1sACUHK7ywdJFxG_Q-py72bMd6KV5K6xxR4OSYizBj5AX0awXaeUcib97iSQXz0nhyn-M-coOoiv-H9d03Gg1RGh1pZ2a6NPQRdhVrqXy5qYswuWo0_0DskhBdDfIL7_BagwoSC6LRHH_g4OonrOgVKGceIOZsT8FEha82fdqpYrtHoqFep_Drn-HyQr77wEr3t7MDJv13T3gBIZsaaC1UgiefoQevrOytp31EYGkTCRkVaGPnWZnww',
        origin: 'ترکیه',
        fabric: 'توری ظریف مجلسی',
        sizes: ['S', 'M', 'L', 'XL'],
        isDiscounted: false,
      },
    ],
    cart: [
      { productId: 1, qty: 1, size: 'M' },
      { productId: 5, qty: 1, size: 'فری‌سایز' },
    ],
  };

  function readStore() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            siteSettings: Object.assign({}, DEFAULT_DATA.siteSettings, parsed.siteSettings || {}),
            products: Array.isArray(parsed.products) && parsed.products.length > 0 ? parsed.products : DEFAULT_DATA.products,
            cart: Array.isArray(parsed.cart) ? parsed.cart : DEFAULT_DATA.cart,
            _raw: parsed,
          };
        }
      }
    } catch (e) {
      // Ignore storage access errors
    }
    return {
      siteSettings: DEFAULT_DATA.siteSettings,
      products: DEFAULT_DATA.products,
      cart: DEFAULT_DATA.cart,
      _raw: null,
    };
  }

  function saveCart(cart) {
    try {
      var current = readStore();
      var payload = current._raw ? Object.assign({}, current._raw, { cart: cart }) : {
        siteSettings: current.siteSettings,
        products: current.products,
        cart: cart,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function formatFaNumber(num) {
    try {
      return Number(num).toLocaleString('fa-IR');
    } catch (e) {
      return String(num);
    }
  }

  function formatToman(num) {
    return formatFaNumber(num) + ' تومان';
  }

  var toastTimer = null;
  function showToast(message) {
    var toastEl = document.getElementById('app-toast');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2800);
  }

  function updateCartBadge() {
    var store = readStore();
    var count = store.cart.reduce(function (sum, item) {
      return sum + (Number(item.qty) || 0);
    }, 0);
    var badges = document.querySelectorAll('[data-cart-count]');
    badges.forEach(function (el) {
      el.textContent = formatFaNumber(count);
    });
  }

  function addToCart(product) {
    var store = readStore();
    var nextCart = store.cart.slice();
    var defaultSize = Array.isArray(product.sizes) && product.sizes.length > 0 ? product.sizes[0] : 'فری‌سایز';
    var existing = nextCart.find(function (item) {
      return item.productId === product.id;
    });
    if (existing) {
      existing.qty = (Number(existing.qty) || 0) + 1;
    } else {
      nextCart.push({ productId: product.id, qty: 1, size: defaultSize });
    }
    saveCart(nextCart);
    updateCartBadge();
    showToast('«' + product.title + '» به سبد خرید اضافه شد.');
  }

  function hydrateBrand() {
    var settings = readStore().siteSettings;
    document.querySelectorAll('[data-brand-name]').forEach(function (el) {
      el.textContent = settings.brandName;
    });
    document.querySelectorAll('[data-footer-about]').forEach(function (el) {
      el.textContent = settings.footerAbout;
    });
    document.querySelectorAll('[data-shipping-notice]').forEach(function (el) {
      el.textContent = settings.shippingNotice;
    });
    document.querySelectorAll('[data-copyright]').forEach(function (el) {
      el.textContent = settings.copyrightText;
    });
    document.querySelectorAll('[data-phone-link]').forEach(function (el) {
      el.textContent = settings.supportPhone;
      el.setAttribute('href', 'tel:' + settings.supportPhone);
    });
    document.querySelectorAll('[data-telegram-link]').forEach(function (el) {
      el.setAttribute('href', settings.telegramUrl);
      if (el.hasAttribute('data-telegram-text')) {
        el.textContent = settings.telegramUrl;
      }
    });
    document.querySelectorAll('[data-card-display]').forEach(function (el) {
      el.textContent = settings.destinationCardDisplay;
    });
  }

  function setupDrawer() {
    var openBtn = document.querySelector('[data-drawer-open]');
    var closeBtn = document.querySelector('[data-drawer-close]');
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    if (!drawer || !backdrop) return;

    function open() {
      drawer.classList.add('open');
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  function setupFaq() {
    document.querySelectorAll('.faq-item').forEach(function (item) {
      var trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        var isOpen = item.classList.toggle('open');
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  function setupCopyButtons() {
    document.querySelectorAll('[data-copy-value]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-copy-value') || '';
        if (value === 'phone') value = readStore().siteSettings.supportPhone;
        if (value === 'card') value = readStore().siteSettings.destinationCardRaw;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(
            function () {
              showToast('کپی شد: ' + value);
            },
            function () {
              showToast('امکان کپی خودکار وجود نداشت.');
            }
          );
        } else {
          showToast(value);
        }
      });
    });
  }

  function setupContactForm() {
    var form = document.getElementById('contact-form');
    var feedback = document.getElementById('contact-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.querySelector('#contact-name').value || '').trim();
      var phone = (form.querySelector('#contact-phone').value || '').trim();
      var message = (form.querySelector('#contact-message').value || '').trim();

      feedback.className = 'form-feedback';
      if (!name || !phone || !message) {
        feedback.textContent = 'لطفاً نام، شماره تماس و متن پیام را کامل وارد کنید.';
        feedback.classList.add('error');
        return;
      }

      feedback.textContent =
        'پیام شما با موفقیت ثبت شد. پشتیبانی ' +
        readStore().siteSettings.brandName +
        ' در کوتاه‌ترین زمان با شما تماس می‌گیرد.';
      feedback.classList.add('success');
      form.reset();
    });
  }

  function createProductCard(product, settings) {
    var article = document.createElement('article');
    article.className = 'product-card';

    var media = document.createElement('a');
    media.className = 'product-media';
    media.href = './#/product/' + encodeURIComponent(String(product.id));

    var img = document.createElement('img');
    img.src = product.image;
    img.alt = product.title;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    media.appendChild(img);

    if (product.isDiscounted) {
      var badge = document.createElement('span');
      badge.className = 'product-badge';
      badge.textContent = 'تخفیف ویژه';
      media.appendChild(badge);
    }

    var body = document.createElement('div');
    body.className = 'product-body';

    var meta = document.createElement('div');
    meta.className = 'product-meta';
    var cat = document.createElement('span');
    cat.textContent = product.category;
    var code = document.createElement('span');
    code.className = 'ltr';
    code.textContent = product.code || '';
    meta.appendChild(cat);
    meta.appendChild(code);

    var title = document.createElement('h3');
    title.className = 'product-title';
    var titleLink = document.createElement('a');
    titleLink.href = './#/product/' + encodeURIComponent(String(product.id));
    titleLink.textContent = product.title;
    title.appendChild(titleLink);

    var desc = document.createElement('p');
    desc.className = 'product-desc';
    desc.textContent = product.description;

    var footer = document.createElement('div');
    footer.className = 'product-footer';

    var price = document.createElement('div');
    price.className = 'product-price';
    price.textContent = formatToman(product.price);

    var actions = document.createElement('div');
    actions.className = 'product-actions';

    var addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn-primary';
    addBtn.textContent = settings.addToCartLabel || 'افزودن به سبد';
    addBtn.addEventListener('click', function () {
      addToCart(product);
    });

    var tgLink = document.createElement('a');
    tgLink.className = 'btn btn-outline';
    tgLink.href = settings.telegramUrl;
    tgLink.target = '_blank';
    tgLink.rel = 'noopener noreferrer';
    tgLink.textContent = settings.buyTelegramLabel || 'خرید از تلگرام';

    actions.appendChild(addBtn);
    actions.appendChild(tgLink);
    footer.appendChild(price);
    footer.appendChild(actions);

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(footer);

    article.appendChild(media);
    article.appendChild(body);
    return article;
  }

  function setupProductsPage() {
    var grid = document.getElementById('products-grid');
    if (!grid) return;

    var searchInput = document.getElementById('filter-search');
    var categorySelect = document.getElementById('filter-category');
    var sortSelect = document.getElementById('filter-sort');
    var countEl = document.getElementById('products-count');

    var store = readStore();
    var categories = [];
    store.products.forEach(function (p) {
      if (p.category && categories.indexOf(p.category) === -1) {
        categories.push(p.category);
      }
    });
    if (categorySelect) {
      categories.forEach(function (c) {
        var opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        categorySelect.appendChild(opt);
      });
    }

    function render() {
      var latest = readStore();
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var selectedCat = categorySelect ? categorySelect.value : 'all';
      var sortBy = sortSelect ? sortSelect.value : 'default';

      var filtered = latest.products.filter(function (p) {
        var matchesCat = selectedCat === 'all' || p.category === selectedCat;
        var haystack = [p.title, p.category, p.code, p.description].join(' ').toLowerCase();
        var matchesQuery = !query || haystack.indexOf(query) !== -1;
        return matchesCat && matchesQuery;
      });

      if (sortBy === 'price-asc') {
        filtered.sort(function (a, b) { return a.price - b.price; });
      } else if (sortBy === 'price-desc') {
        filtered.sort(function (a, b) { return b.price - a.price; });
      }

      grid.textContent = '';
      if (countEl) {
        countEl.textContent = formatFaNumber(filtered.length) + ' محصول';
      }

      if (filtered.length === 0) {
        var empty = document.createElement('div');
        empty.className = 'empty-state';
        var h3 = document.createElement('h3');
        h3.textContent = 'محصولی با این فیلتر پیدا نشد';
        var p = document.createElement('p');
        p.textContent = 'عبارت جستجو یا دسته‌بندی انتخاب‌شده را تغییر دهید.';
        empty.appendChild(h3);
        empty.appendChild(p);
        grid.appendChild(empty);
        return;
      }

      filtered.forEach(function (product) {
        grid.appendChild(createProductCard(product, latest.siteSettings));
      });
    }

    if (searchInput) searchInput.addEventListener('input', render);
    if (categorySelect) categorySelect.addEventListener('change', render);
    if (sortSelect) sortSelect.addEventListener('change', render);
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    hydrateBrand();
    updateCartBadge();
    setupDrawer();
    setupFaq();
    setupCopyButtons();
    setupContactForm();
    setupProductsPage();
  });
})();
